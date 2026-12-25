"""python3 tools/build.py          -> build/dev/index.html (private Dev page)
python3 tools/build.py web      -> also web/index.html (the public address)"""
import pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
read = lambda p: (root / p).read_text(encoding='utf-8')
engine = read('src/engine.js').split("if(typeof module")[0]
page = read('src/shell.html') + read('src/art.js') + read('src/figures.js') + engine + read('src/world.js') + read('src/music.js') + read('src/sound.js') + read('src/app.js') + '</script>\n</body>\n</html>\n'
def save(p, s):
    f = root / p; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(s, encoding='utf-8'); print(p, len(s))
save('build/dev/index.html', page)
if 'web' in sys.argv[1:]:
    # DEV: the test speed button only exists on the Dev page
    assert page.count('const DEV=true') == 1
    save('web/index.html', page.replace('const DEV=true', 'const DEV=false').replace('</title>\n', '</title>\n' + read('tools/web-head.html'), 1))
