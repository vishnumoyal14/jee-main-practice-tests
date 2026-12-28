import os

HERE = os.path.dirname(os.path.abspath(__file__))

def read(name):
    with open(os.path.join(HERE, name), encoding='utf-8') as f:
        return f.read()

html = read('shell.html')
html = html.replace('/*CSS*/', read('style.css'))
html = html.replace('/*QUESTIONS*/', read('questions.js'))
html = html.replace('/*CORE*/', read('core.js'))
html = html.replace('/*UI1*/', read('ui1.js'))
html = html.replace('/*UI2*/', read('ui2.js'))
html = html.replace('/*UI3*/', read('ui3.js'))
html = html.replace('/*UI4*/', read('ui4.js'))

path = os.path.join(HERE, 'index.html')
with open(path, 'w', encoding='utf-8') as f:
    f.write(html)
print('wrote', path, len(html), 'bytes')
