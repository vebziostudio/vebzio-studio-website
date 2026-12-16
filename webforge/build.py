import io,sys
shell=open('shell.html',encoding='utf8').read()
js=open('app.js',encoding='utf8').read()
if '/*__APP_JS__*/' not in shell: sys.exit("placeholder missing")
out=shell.replace('/*__APP_JS__*/', js)
open('index.html','w',encoding='utf8').write(out)
print("built index.html:", len(out), "bytes")
