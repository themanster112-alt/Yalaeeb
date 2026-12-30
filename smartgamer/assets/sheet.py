"""Build one catalogue sheet per pack: catalog/<pack>.jpg"""
from PIL import Image,ImageDraw,ImageFont
import os
f=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf',12);F=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf',26)
for pack in sorted(os.listdir('thumbs')):
    fs=sorted(os.listdir('thumbs/'+pack),key=str.lower);n=len(fs)
    if not n:continue
    cols=10 if n>20 else min(n,7);S=150;top=46
    img=Image.new('RGB',(cols*S,top+((n+cols-1)//cols)*(S+20)),(10,10,12));d=ImageDraw.Draw(img)
    d.text((10,8),f'{pack}  ({n})',fill=(232,87,27),font=F)
    for i,fn in enumerate(fs):
        x,y=(i%cols)*S,top+(i//cols)*(S+20);img.paste(Image.open(f'thumbs/{pack}/{fn}').resize((S,S)),(x,y));d.text((x+4,y+S+2),fn[:-4][:22],fill=(220,220,220),font=f)
    img.save(f'catalog/{pack}.jpg',quality=82)
