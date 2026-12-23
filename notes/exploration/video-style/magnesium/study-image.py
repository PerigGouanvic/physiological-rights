# compose la capture de l'étude (ScienceDirect) en feuille : en-tête + résumé, sans les boutons du site, sur le papier de la vidéo
import sys
from PIL import Image, ImageChops
im=Image.open(sys.argv[1]).convert("RGB"); W=im.width
im.paste((255,255,255),(303,308,350,356)); im.paste((255,255,255),(235,382,257,405))
top=im.crop((0,0,W,428)); ab=im.crop((0,650,W,im.height)); H=top.height+ab.height
o=Image.new("RGB",(W,H),"white"); o.paste(top,(0,0)); o.paste(ab,(0,top.height))
o=ImageChops.multiply(o,Image.new("RGB",o.size,(251,249,244))).resize((W*3//2,H*3//2),Image.LANCZOS)
o.save(sys.argv[2],quality=90); print(o.size)
