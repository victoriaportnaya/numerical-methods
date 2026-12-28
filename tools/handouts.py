"""Build the bilingual handouts with Node.js + PyMuPDF. Run from the repository root."""
import json, struct, sys, zlib, subprocess
from pathlib import Path
import fitz

def sfnt(name):
    data = Path(name+'.woff').read_bytes()
    num = struct.unpack_from('>H',data,12)[0]
    p=2**(num.bit_length()-1)
    head = data[4:8]+struct.pack('>4H',num,p*16,p.bit_length()-1,16*(num-p))
    body = bytearray()
    for j in range(num):
        tag,off,length,size,check=struct.unpack_from('>4sIIII',data,44+j*20)
        buf=data[off:off+length]
        if size>length: buf=zlib.decompress(buf)
        head+=struct.pack('>4sIII',tag,check,12+num*16+len(body),size)
        body.extend(buf+b'\x00'*(-size%4))
    return fitz.Font(fontbuffer=head+body)

data=json.loads(subprocess.check_output(['node','tools/handouts.cjs']))
serif,math=sfnt('stix-text'),sfnt('stix-math')
bold,regular=fitz.Font('hebo'),fitz.Font('helv')
ink,link,sub,sky,white=[fitz.sRGB_to_pdf(int(v,16)) for v in ('142344','214fc0','475b79','eef4fe','ffffff')]
dest=Path('handouts')
dest.mkdir(exist_ok=True)
import unicodedata
offsets={c:(.21 if c in "ⱼₕᵢₖₙₓₘₜᵧᵣ" else -.38) for c in "ⱼₕᵢₖᵉₙₓₘᵀᵖᵏₜᵧᵣ"}
def sets(text,f):
    group=None
    s=''
    for ch in text:
        if ch in offsets:
            if s:yield s,group,0
            group=None
            s=''
            yield unicodedata.normalize('NFKC',ch),serif,offsets[ch]
            continue
        font=next((t for t in (f,serif,math,regular) if t.has_glyph(ord(ch))),None)
        if font is None: raise ValueError(ch+' U+%04x'%ord(ch))
        if group is not font and s:
            yield s,group,0
            s=''
        group=font
        s+=ch
    if s:yield s,group,0

def measure(text,f,size):
    return sum(g.text_length(t,fontsize=size*(.7 if shift else 1)) for t,g,shift in sets(text,f))

def lines(text,f,size,width):
    space=measure(' ',f,size)
    line=''
    for word in text.split():
        length=measure(word,f,size)
        if line and used+length+space>width:
            yield line
            line=''
        used=used+space+length if line else length
        line=(line+' '+word).strip()
    if line:yield line

def write(page,x,y,s,f,size,color):
    writer=fitz.TextWriter(page.rect)
    for t,g,shift in sets(s,f):
        pt=size*(.7 if shift else 1)
        writer.append((x,y+shift*size),t,font=g,fontsize=pt)
        x+=g.text_length(t,fontsize=pt)
    assert x<560,(x,s)
    writer.write_text(page,color=color)

def maths(page,y,k,scale,pad):
    body=data['equations'][k]
    box=body['box']
    a,b,w,h=map(float,box.split())
    fac=min(.016*scale,469/w,77/h)
    width,height=w*fac,h*fac
    gap=pad*scale
    if page is not None:
        svg=('<svg xmlns="http://www.w3.org/2000/svg" width="%g" height="%g" viewBox="%s" fill="#152e60">'%(w,h,box)+body['svg']+'</svg>')
        doc=fitz.open('svg',svg.encode())
        form=fitz.open('pdf',doc.convert_to_pdf())
        assert form[0].get_drawings(),k
        page.draw_rect((41,y,554,y+height+gap*2),fill=sky,color=None,radius=.09)
        page.show_pdf_page(fitz.Rect((595-width)/2,y+gap,(595+width)/2,y+gap+height),form,0)
    return y+height+gap*2+11*scale

def build(n,lesson,lang):
    doc=fitz.open()
    def L(a,b):return (a,b)[lang]
    def t(k):return k[lang]
    title=t(lesson['title'])
    code=L('en','uk')
    book=lesson['book']
    proof=lesson['proof']
    doc.set_metadata({'title':title,'author':'Numerics','subject':L('Numerical methods','Чисельні методи')})
    sections=[]
    def section(label,heading,blocks,route,action,method=False):
        sections.append((label,heading,blocks,route,action,method))
    section(L('Theory','Теорія'),title,[('lead',t(book[0])),t(book[1]),t(book[2]),book[3],t(book[4]),book[5],t(book[6]),
        ('label',L('Convergence and limitations','Збіжність та обмеження')),t(lesson['rate']),t(lesson['trap'])],
        'theory/1',L('Read the full chapter','Відкрити розділ підручника'))
    blocks=[t(proof[1])]
    for j,(reason,phrase,eq) in enumerate(lesson['steps'],1):
        blocks.extend([('label',str(j)+'   '+t(reason)),t(phrase),eq])
    section(L('Proof','Доведення'),t(proof[0]),blocks,'studio/film',L('Watch the visual explanation','Переглянути візуальне пояснення'))
    for method in lesson['methods']:
        blocks=[t(method['goal'])]
        for j,(step,eq) in enumerate(method['steps'],1):
            blocks.extend([('step',str(j).zfill(2),t(step)),eq])
        section(L('Algorithm','Алгоритм'),t(method['name']),blocks,'algorithm',L('Practise the steps','Пройти кроки алгоритму'),True)
    section(L('Practice','Практика'),L('Worked example and exercises','Розбір прикладу та вправи'),[t(book[7]),t(book[8]),book[9],t(book[10]),
        ('label',L('Try it yourself','Спробуйте самостійно')),'1.  '+t(book[11]),'2.  '+t(book[13]),'3.  '+t(lesson['problem']),
        ('label',L('Check your answers','Звірте відповіді')),'1.  '+t(book[12]),'2.  '+t(book[14]),
        '3.  '+t(lesson['hint'])+'   '+L('Result','Результат')+' ≈ '+format(lesson['answer'],'.9g')+'.'],
        'studio/book',L('Run the Python notebook','Відкрити блокнот Python'))
    scales=[]
    for p,(label,heading,blocks,route,action,method) in enumerate(sections,1):
        page=doc.new_page(width=595,height=842)
        write(page,41,44,'NM',bold,18,link)
        write(page,89,43,L('Numerical Methods','Чисельні методи'),bold,11,ink)
        hdr=L('Lesson','Урок')+' %02d    /    '%n+label
        write(page,552-measure(hdr,bold,10.5),43,hdr,bold,10.5,link)
        page.draw_line((41,58),(554,58),color=(.80,.85,.91),width=.8)
        def layout(pg,scale):
            y=80
            for block in [('heading',heading)]+blocks:
                if isinstance(block,dict):
                    y=maths(pg,y,block['eq'],scale,7 if method else 11)
                    continue
                kind='body' if isinstance(block,str) else block[0]
                txt=block if kind=='body' else block[-1]
                f,size,lh,after,color={'body':(serif,13.6,17.6,10,ink),'step':(serif,13.3,16.8,6,ink),'label':(bold,13.5,17,6,link),
                    'lead':(bold,14,18.3,11,link),'heading':(bold,23.5,27,17,ink)}[kind]
                shift=30 if kind=='step' else 0
                if kind=='label':y+=5*scale
                if pg and shift:write(pg,42,y+12*scale,block[1],bold,11*scale,link)
                for line in lines(txt,f,size*scale,510-shift):
                    if pg:write(pg,42+shift,y+size*scale,line,f,size*scale,color)
                    y+=lh*scale
                y+=after*scale
            return y
        scale=1.07
        while layout(None,scale)>781:scale-=.015
        scales.append(round(scale,2))
        assert scale>=.73,(title,label,scale)
        assert layout(page,scale)<782
        page.draw_line((41,788),(554,788),color=(.80,.85,.91),width=.8)
        write(page,42,812,action+'  →',bold,10.6,link)
        page.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(40,793,410,825),'uri':'https://victoriaportnaya.github.io/numerical-methods/#lesson/%d/%s'%(n,route)})
        write(page,487,812,'%02d   /   %02d'%(p,len(sections)),bold,10,sub)
    doc.set_toc([[1,s[0]+' · '+s[1],p] for p,s in enumerate(sections,1)])
    doc.subset_fonts()
    name=dest/('Numerics-%02d-%s.pdf'%(n,code))
    doc.save(name,garbage=4,deflate=True)
    doc.close()
    check=fitz.open(name)
    for p in check:
        assert len(p.get_text())>190 and len(p.get_links())==1 and '\ufffd' not in p.get_text(),(name,p.number)
    print(name,scales)

for n,lesson in enumerate(data['lessons'],1):
    if len(sys.argv)>1 and str(n) not in sys.argv[1:]:continue
    for lang in [0,1]:build(n,lesson,lang)
