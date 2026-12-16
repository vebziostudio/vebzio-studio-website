import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAppServer } from '../../server/src/app.js';
import { loadConfig } from '../../server/src/config/env.js';

async function runLoadBenchmark() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vebzio-load-'));
  const dbPath = path.join(tmpDir, 'load.sqlite');
  const config = loadConfig({
    ...process.env,
    NODE_ENV: 'test',
    PORT: '0',
    SQLITE_DB_PATH: dbPath,
    RATE_LIMIT_MAX_PUBLIC: '5000',
    RATE_LIMIT_MAX_AUTH: '5000'
  });

  const bundle = createAppServer(config);
  await new Promise<void>((resolve) => bundle.server.listen(0, '127.0.0.1', resolve));
  const addr = bundle.server.address();
  const baseUrl = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;

  try {
    // Warm up HTTP client pool and SQLite prepared statements
    const warmup = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(warmup.status, 200);

    const healthLatencies: number[] = [];
    const waves = 5;
    const concurrency = 25;
    const healthCount = waves * concurrency;
    const startHealth = performance.now();

    for (let w = 0; w < waves; w++) {
      await Promise.all(
        Array.from({ length: concurrency }, async () => {
          const t0 = performance.now();
          const res = await fetch(`${baseUrl}/api/v1/health`);
          assert.equal(res.status, 200);
          healthLatencies.push(performance.now() - t0);
        })
      );
    }
    const healthTotalMs = performance.now() - startHealth;

    const writeLatencies: number[] = [];
    const writeWaves = 4;
    const writeConcurrency = 15;
    const writeCount = writeWaves * writeConcurrency;
    const startWrite = performance.now();

    for (let w = 0; w < writeWaves; w++) {
      await Promise.all(
        Array.from({ length: writeConcurrency }, async (_, idx) => {
          const seq = w * writeConcurrency + idx;
          const t0 = performance.now();
          const res = await fetch(`${baseUrl}/api/v1/enquiries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fullName: `Load Client ${seq}`,
              email: `load${seq}@example.in`,
              phone: '+91 98220 55443',
              companyName: `Load Test Co ${seq}`,
              city: seq % 2 === 0 ? 'Pune' : 'Mumbai',
              solutionType: 'Web Application',
              budgetRange: '₹75,000 – ₹2,00,000',
              projectBrief: 'Load testing concurrent enquiry persistence and SQLite WAL safety.',
              consentAccepted: true
            })
          });
          assert.equal(res.status, 201);
          writeLatencies.push(performance.now() - t0);
        })
      );
    }
    const writeTotalMs = performance.now() - startWrite;

    const percentile = (arr: number[], p: number) => {
      const sorted = [...arr].sort((a, b) => a - b);
      return Number((sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))] ?? 0).toFixed(2));
    };

    const healthP95 = percentile(healthLatencies, 0.95);
    const writeP95 = percentile(writeLatencies, 0.95);
    const serverSnapshot = bundle.metrics.snapshot();

    assert.equal(serverSnapshot.error5xx, 0);
    assert.ok(healthP95 < 500, `Health p95 latency too high: ${healthP95}ms`);
    assert.ok(writeP95 < 1000, `Write p95 latency too high: ${writeP95}ms`);

    console.log(
      JSON.stringify(
        {
          loadTest: 'PASS',
          serverMetrics: serverSnapshot,
          health: {
            requests: healthCount,
            concurrency,
            totalMs: Number(healthTotalMs.toFixed(2)),
            p50Ms: percentile(healthLatencies, 0.5),
            p95Ms: healthP95
          },
          enquiryWrites: {
            requests: writeCount,
            concurrency: writeConcurrency,
            totalMs: Number(writeTotalMs.toFixed(2)),
            p50Ms: percentile(writeLatencies, 0.5),
            p95Ms: writeP95
          }
        },
        null,
        2
      )
    );
  } finally {
    await bundle.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

void runLoadBenchmark();

