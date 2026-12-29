import { execSync } from 'node:child_process';
import fs from 'node:fs';

const URL = process.argv[2] || 'http://localhost:3000';
let report = `# Pre-Launch Audit Report (${URL})\n\nGenerated: ${new Date().toISOString()}\n\n`;

const checks = [
  { name: 'Leaked Secrets (Gitleaks)', cmd: 'gitleaks detect --no-git -v' },
  { name: 'Dependency Security (npm audit)', cmd: 'npm audit --audit-level=moderate' },
  { name: 'Unused Code & Files (Knip)', cmd: 'npx -y knip' },
  { name: 'Broken Links (Linkinator)', cmd: `npx -y linkinator ${URL} --recurse --skip "mailto:,tel:"` },
  { name: 'Accessibility (Pa11y)', cmd: `npx -y pa11y ${URL}` },
  { name: 'Load Test (Autocannon)', cmd: `npx -y autocannon -c 50 -d 5 ${URL}` },
  {
    name: 'Speed & SEO (Lighthouse)',
    cmd: `npx -y lighthouse ${URL} --only-categories=performance,seo,accessibility --chrome-flags="--headless" --output=json --quiet`
  }
];

let failedCount = 0;

for (const check of checks) {
  try {
    execSync(check.cmd, { encoding: 'utf8', stdio: 'pipe' });
    report += `## PASS: ${check.name}\n\n`;
  } catch (err) {
    failedCount += 1;
    const output = err?.stdout || err?.stderr || err?.message || 'Unknown error';
    report += `## FAIL: ${check.name}\n\`\`\`\n${String(output).slice(0, 2000)}\n\`\`\`\n\n`;
  }
}

fs.writeFileSync('audit-report.md', report, 'utf8');
console.log(`Audit complete: ${checks.length - failedCount}/${checks.length} passed. Report written to audit-report.md`);
if (failedCount > 0) {
  process.exitCode = 1;
}

