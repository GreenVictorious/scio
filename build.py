#!/usr/bin/env python3
"""Build the installable web app (PWA) of Scio into docs/ from src/index.html + src/micas.json.

The claude.ai artifact keeps using index.html as is; this script derives a
self-contained version with no third-party requests and a strict CSP.
"""
import hashlib, json, re, shutil, pathlib

ROOT = pathlib.Path(__file__).parent
WEB = ROOT / 'docs'
src = (ROOT / 'src' / 'index.html').read_text(encoding='utf8')

def take(pattern, text, flags=re.S):
    m = re.search(pattern, text, flags)
    assert m, pattern
    return m

# 1. Pull the main inline script out into app.js (CSP forbids inline scripts).
m = take(r'<script>\n(.*?)\n</script>', src)
app = m.group(1)
app = re.sub(r"^addEventListener\('claude:export'.*$\n?", '', app, flags=re.M)
assert 'claude' not in app, 'claude-specific code left in app.js'
app += """
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let rl=0;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=1;location.reload()}});addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{}))}
"""
html = src[:m.start()] + '<script src="app.js"></script>' + src[m.end():]

# The friends' mailbox server (empty = feature hidden). SCIO_API overrides it for local tests.
import os
am = take(r"^const API='([^']*)';$", app, re.M)
api = os.environ.get('SCIO_API', am.group(1))
assert api == '' or re.fullmatch(r'https://[a-z0-9.-]+|http://localhost:\d+', api), 'bad API origin'
app = app[:am.start()] + f"const API='{api}';" + app[am.end():]

# 2. Drop the artifact-only module script and search metadata.
html = re.sub(r'<script type="module">.*?</script>\n?', '', html, flags=re.S)
html = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', html)

# 3. Fonts are served locally: no request leaves the app's own origin.
html = re.sub(r'<link rel="preconnect"[^>]*>\n?', '', html)
html = re.sub(r'<link href="https://fonts.googleapis.com[^>]*>', '<link rel="stylesheet" href="fonts.css">', html)
assert 'http://' not in html and 'https://' not in html.replace('http://www.w3.org/2000/svg', ''), 'external URL left'

# 4. Security and install metadata.
csp = (f"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
       f"img-src 'self' data:; font-src 'self'; connect-src 'self'{(' ' + api) if api else ''}; manifest-src 'self'; "
       "worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'")
head = f'''<meta http-equiv="Content-Security-Policy" content="{csp}">
<meta name="referrer" content="no-referrer">
<meta name="description" content="Scio : des micas de savoir à faire défiler, en séries pédagogiques.">
<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Scio">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
'''
html = html.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + head, 1)

WEB.mkdir(exist_ok=True)
(WEB / 'index.html').write_text(html, encoding='utf8')
(WEB / 'app.js').write_text(app, encoding='utf8')
shutil.copy(ROOT / 'src' / 'micas.json', WEB / 'micas.json')
json.loads((WEB / 'micas.json').read_text(encoding='utf8'))

(WEB / 'manifest.webmanifest').write_text(json.dumps({
    "name": "Scio", "short_name": "Scio", "lang": "fr",
    "description": "Des micas de savoir à faire défiler, en séries pédagogiques.",
    "start_url": "./", "scope": "./", "display": "standalone",
    "background_color": "#ffffff", "theme_color": "#ffffff",
    "icons": [
        {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
        {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
        {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
    ]
}, ensure_ascii=False, indent=1), encoding='utf8')

# 5. Service worker: works offline; the version changes whenever a file changes,
#    so an update replaces the old cache.
shell = ['./', 'index.html', 'app.js', 'fonts.css', 'micas.json', 'manifest.webmanifest',
         'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'] + \
        ['fonts/' + p.name for p in sorted((WEB / 'fonts').glob('*.woff2'))]
h = hashlib.sha256()
for f in shell[1:]:
    h.update((WEB / f).read_bytes())
version = h.hexdigest()[:12]
(WEB / 'sw.js').write_text(f"""const V='scio-{version}',SHELL={json.dumps(shell)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // Network first, so new micas arrive; cache as a fallback when offline.
 e.respondWith(fetch(e.request,{{cache:'no-cache'}}).then(r=>{{if(r.ok){{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}}return r}}).catch(()=>caches.match(e.request,{{ignoreSearch:true}})));
}});
""", encoding='utf8')
print('built docs/ version', version, '-', sum(1 for r in json.loads((WEB / 'micas.json').read_text()) if r), 'micas in json')
