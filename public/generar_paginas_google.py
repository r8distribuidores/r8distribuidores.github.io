import re, json, html, unicodedata, os, datetime
SRC='/home/claude/web/src'; OUT='/home/claude/dist'
inv=open(f'{SRC}/inventory.js').read()
rows=re.findall(r'\["(R8-\d+)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*(null|"[^"]*")\]',inv)
EXCL={'Anestésicos','Hormonas'}  # productos regulados: no se publicitan en páginas para Google
rows=[r for r in rows if r[2] not in EXCL]
fs=open(f'{SRC}/fichas.js').read()
fichas=[]
for m in re.finditer(r"'(R8-\d+)':\s*\{(.*?)\n  \}",fs,re.S):
    b=m.group(2)
    g=lambda k: (re.search(k+r":\s*'((?:[^'\\]|\\.)*)'",b) or [None,''])[1]
    apps=re.findall(r"'((?:[^'\\]|\\.)*)'",(re.search(r"aplicaciones:\s*\[(.*?)\]",b,re.S) or [None,''])[1])
    imgs=re.findall(r"'((?:[^'\\]|\\.)*)'",(re.search(r"imagenes:\s*\[(.*?)\]",b,re.S) or [None,''])[1])
    fichas.append(dict(code=m.group(1),titulo=g('titulo'),grupo=g('grupo'),resumen=g('resumen'),apps=apps,imgs=imgs))
def slug(t):
    t=unicodedata.normalize('NFKD',t).encode('ascii','ignore').decode().lower()
    t=re.sub(r'\(.*?\)','',t); return re.sub(r'[^a-z0-9]+','-',t).strip('-')
WA='51971380158'
def wa(msg): 
    from urllib.parse import quote; return f'https://wa.me/{WA}?text={quote(msg)}'
CSS='''body{margin:0;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1c2452;background:#f6f8fd;line-height:1.6}
a{color:#2B3F9A}header,main,footer{max-width:1040px;margin:0 auto;padding:18px}
header{display:flex;align-items:center;gap:12px;justify-content:space-between}header a.logo{display:flex;align-items:center;gap:10px;font-weight:700;text-decoration:none;color:#1c2452}
.btn{display:inline-block;background:#1fa855;color:#fff;text-decoration:none;font-weight:700;border-radius:10px;padding:12px 18px}
.btn2{display:inline-block;border:1.5px solid #2B3F9A;color:#2B3F9A;text-decoration:none;font-weight:600;border-radius:10px;padding:10px 16px}
h1{font-family:Georgia,serif;font-size:2rem;line-height:1.2;margin:.3em 0}h2{font-family:Georgia,serif;margin-top:1.6em}
.card{background:#fff;border:1px solid #e1e6f4;border-radius:14px;padding:18px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;list-style:none;padding:0}
.grid li{background:#fff;border:1px solid #e1e6f4;border-radius:10px;padding:10px 12px;display:flex;justify-content:space-between;gap:8px;align-items:center}
.grid small{color:#6b7394}.grid a.c{font-size:.8rem;font-weight:700;text-decoration:none;white-space:nowrap}
.prod{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}.prod img{width:100%;border-radius:14px}
nav.cats a{display:inline-block;margin:0 8px 6px 0;font-size:.9rem}
footer{color:#6b7394;font-size:.85rem;border-top:1px solid #e1e6f4;margin-top:30px}
@media(max-width:700px){.prod{grid-template-columns:1fr}h1{font-size:1.6rem}}'''
def page(title,desc,canon,body,extra_head=''):
    return f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{canon}"><link rel="icon" type="image/jpeg" href="/logo.jpg">
<meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:url" content="{canon}">
<style>{CSS}</style>{extra_head}</head><body>
<header><a class="logo" href="/"><img src="/logo.jpg" alt="R8 Distribuidores" height="40">R8 Distribuidores</a><a class="btn" href="{wa('Hola R8 Distribuidores, quiero cotizar')}">Cotizar por WhatsApp</a></header>
<main>{body}</main>
<footer><p>© {datetime.date.today().year} R8 Distribuidores · RUC 10400359640 · Comas, Lima, Perú · WhatsApp 971 380 158 / 942 083 274 · ventas@r8distribuidores.com</p>
<p>Insumos químicos para preparados magistrales, cosmética y nutrición, y material médico. Envíos a todo el Perú. Lote, vencimiento y certificado de análisis (COA) a pedido.</p></footer>
</body></html>'''
urls=['https://r8distribuidores.com/','https://r8distribuidores.com/catalogo/']
# Páginas de productos destacados
fslugs=[]
for f in fichas:
    name=f['titulo'].split(' · ')[0]; s=slug(name); fslugs.append((s,name))
    canon=f'https://r8distribuidores.com/productos/{s}/'; urls.append(canon)
    img=f['imgs'][0] if f['imgs'] else ''
    apps=''.join(f'<li>{html.escape(a)}</li>' for a in f['apps'])
    ld={"@context":"https://schema.org","@type":"Product","name":name,"sku":f['code'],"image":f"https://r8distribuidores.com/{img}","description":f['resumen'],"brand":{"@type":"Brand","name":"R8 Distribuidores"}}
    body=f'''<p><a href="/catalogo/">← Catálogo completo</a></p>
<div class="prod"><div><img src="/{img}" alt="{html.escape(name)} – R8 Distribuidores" width="1080" height="1080"></div>
<div class="card"><small>Código {f['code']}</small><h1>{html.escape(name)} en Lima, Perú</h1>
<p>{html.escape(f['resumen'])}</p><h2>Principales aplicaciones</h2><ul>{apps}</ul>
<p>Venta por kilo o litro a laboratorios, farmacias magistrales y fabricantes de cosméticos. Se entrega con lote, fecha de vencimiento y certificado de análisis (COA) a pedido. Delivery en Lima y Callao y envíos a todo el Perú.</p>
<p><a class="btn" href="{wa('Hola R8 Distribuidores, quiero cotizar '+name)}">Cotizar {html.escape(name)} por WhatsApp</a></p></div></div>'''
    os.makedirs(f'{OUT}/productos/{s}',exist_ok=True)
    open(f'{OUT}/productos/{s}/index.html','w').write(page(f'{name} en Lima, Perú – precio por kilo | R8 Distribuidores',f"{name}: {f['resumen'][:120]} Cotiza por WhatsApp. Envíos a todo el Perú.",canon,body,f'<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>'))
# Catálogo completo en texto
from collections import OrderedDict
cats=OrderedDict()
for code,name,cat,tipo in rows: cats.setdefault(cat,[]).append((code,json.loads('"'+name+'"')))
nav=''.join(f'<a href="#{slug(c)}">{html.escape(c)} ({len(v)})</a>' for c,v in cats.items())
dest=''.join(f'<a class="btn2" href="/productos/{s}/">{html.escape(n)}</a> ' for s,n in fslugs)
secs=''
for c,v in cats.items():
    lis=''.join(f'<li><span>{html.escape(n)}<br><small>{code}</small></span><a class="c" href="{wa("Hola R8 Distribuidores, quiero cotizar "+n+" ("+code+")")}">Cotizar</a></li>' for code,n in sorted(v,key=lambda x:x[1].lower()))
    secs+=f'<h2 id="{slug(c)}">{html.escape(c)}</h2><ul class="grid">{lis}</ul>'
body=f'''<h1>Catálogo de insumos químicos y material médico – R8 Distribuidores</h1>
<p>{len(rows)} insumos para preparados magistrales, cosmética y nutrición: activos, excipientes, vitaminas, extractos, aceites, emulsionantes, conservantes y más. Venta a laboratorios, farmacias y fabricantes en Lima y todo el Perú, con lote, vencimiento y certificado de análisis (COA) a pedido. Toca "Cotizar" y te respondemos por WhatsApp.</p>
<p><a class="btn" href="/">Ver catálogo interactivo</a></p><h2>Productos destacados</h2><p>{dest}</p><nav class="cats">{nav}</nav>{secs}'''
os.makedirs(f'{OUT}/catalogo',exist_ok=True)
open(f'{OUT}/catalogo/index.html','w').write(page('Catálogo de insumos químicos en Lima, Perú | R8 Distribuidores',f'Catálogo de {len(rows)} insumos químicos para cosmética, preparados magistrales y nutrición: niacinamida, ácido hialurónico, vitamina C, DEET, Icaridina y más. Envíos a todo el Perú.','https://r8distribuidores.com/catalogo/',body))
sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{u}</loc><changefreq>weekly</changefreq></url>\n' for u in urls)+'</urlset>\n'
open(f'{OUT}/sitemap.xml','w').write(sm)
print(len(rows),len(fichas),fslugs)
