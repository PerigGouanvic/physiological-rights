import re,html,os,io,json,urllib.request,urllib.parse,concurrent.futures as c
from PIL import Image
B='https://www.fao.org'
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=25).read()
K="antigua-and-barbuda fiji dominica bahamas united-arab-emirates cambodia benin mongolia grenada ecuador dominican-republic guatemala honduras saint-lucia saintkitts-and-nevis saudi-arabia lebanon turkey thailand japan venezuela qatar barbados ethiopia belize saint-vincent-and-the-grenadines paraguay indonesia guyana china denmark sweden cuba bolivia-plurinational-state-of united-states-of-america albania canada germany india united-kingdom austria ireland australia".split()
os.makedirs('guides-big',exist_ok=True)
def one(k):
    try:
        t=get(f'{B}/nutrition/education/food-dietary-guidelines/regions/{k}/en/').decode('utf8','replace'); r=[]
        for j,m in enumerate(re.findall(r"(?:openPic\(|href=\")['\"]?([^'\"]*eID=tx_cms_showpic[^'\"]*)",t)[:3]):
            u=urllib.parse.urljoin(B,html.unescape(m)); p=get(u).decode('utf8','replace'); s=re.findall(r'<img[^>]+src="([^"]+)"',p)
            if s:
                b=get(urllib.parse.urljoin(B,s[0])); im=Image.open(io.BytesIO(b)); im.convert('RGBA').save(f'guides-big/{k}-{j}.png'); r.append(im.size)
        return k,r
    except Exception as e: return k,'ERR '+str(e)[:90]
with c.ThreadPoolExecutor(8) as e:
    for x in e.map(one,K): print(*x,end=' ; ')
