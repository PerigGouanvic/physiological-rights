---
name: "fiche-tactile"
description: "Pour toute réponse qui contient au moins deux points à commenter : la donner en fiche tactile, où la personne touche un point, répond, puis envoie le tout."
---

# Fiche tactile

La personne peut dire simplement « fiche » : « en fiche », « fais-moi une fiche », « sans fiche ».

La fiche sert surtout au téléphone : elle évite les pavés de texte et les numéros compliqués à taper. Elle permet à la personne de toucher un point, de choisir ou de dicter sa réponse, puis d'envoyer le tout en un message.

## Quand

- Dès que la réponse contient au moins deux points que la personne pourrait commenter, contester ou reprendre.
- Pas pour une réponse d'un seul point, qui reste une phrase ou deux.
- Pas quand Claude demande à la personne de télécharger des documents : tous les liens ensemble, dans une réponse en texte ordinaire avec un titre court par paragraphe, parce qu'on ne peut pas joindre de fichier depuis la fiche.
- Si l'outil `mcp__visualize__show_widget` n'est pas là (terminal, voix, autre application) : texte ordinaire, chaque paragraphe numéroté 1, 2, 3.

## Comment

1. Écrire d'abord la réponse au complet, puis la découper : une idée par point.
2. Charger `mcp__visualize__read_me` (module `interactive`) si ce n'est pas déjà fait dans la conversation, puis appeler `mcp__visualize__show_widget` avec le gabarit plus bas.
3. Ne remplir que deux choses : `CLE` et `D`. Garder le reste tel quel, il a été testé.
   - `CLE` : une clé différente pour chaque fiche, par exemple `fiche-voyage-20260115-1`. Le brouillon des réponses est enregistré sous cette clé. Deux fiches avec la même clé mélangeraient leurs réponses.
   - `D` : les sections. Chaque section est `["Titre", "langue", [points]]`. Chaque point est `["Sujet court", "Texte complet", [["Nom du lien", "adresse"]]]`, les liens étant facultatifs.
4. Le texte des points est hors du bouton, parce que dans un bouton l'application lui garde une petite taille. Ne pas l'y remettre. Les touches « A− » et « A+ » règlent tout le texte de la fiche, sauf elles-mêmes.
5. Hors de la fiche : rien qui appelle une réponse, ni avant ni après. La personne répond soit dans la fiche, soit au message, jamais aux deux. Une correction, une remarque ou une question de dernière minute est donc un point de la fiche. Seul un texte à copier va dans un bloc de code, hors de la fiche.

## Règles de contenu

- Tout le contenu est dans la fiche, liens et DOI compris. Rien d'important ne reste ailleurs.
- Une dizaine de points au plus. Au-delà, couper en deux tours, parce qu'une application peut perdre des réponses longues.
- Pas de numéros dans la fiche. Le sujet court est affiché en titre et désigne le point : il doit être unique et se comprendre seul, parce qu'il revient seul dans le message de la personne.
- Une question à la personne est un point comme les autres, en dernier, et une seule à la fois.
- Mettre la langue du texte (`"en"`, `"fr"`) pour chaque section.
- Dans le code, éviter les guillemets droits à l'intérieur des textes, ou les échapper.

## Lire la réponse

La personne renvoie des lignes « Sujet court : sa réponse ». Répondre à chacune. Un point absent n'est pas un accord : ne rien tenir pour accepté sans réponse.

## Gabarit

```html
<h2 class="sr-only">Points à toucher, chacun ouvrant un champ de réponse, et un message à envoyer</h2>
<style>
:root{--t:22px}
.pt{display:flex;flex-direction:column;gap:4px;width:100%;text-align:left;background:transparent;border:0;border-radius:0;padding:14px 4px 4px;font-size:var(--t)!important;line-height:1.5;color:var(--text-primary);height:auto;white-space:normal;align-items:flex-start}
.pt[aria-expanded="true"]{background:var(--bg-accent)}
.nb{font-size:var(--t)!important;font-weight:500;color:var(--text-accent)}
.tx{font-size:var(--t)!important;line-height:1.5!important;color:var(--text-primary);padding:0 4px 10px;cursor:pointer}
.taille{display:flex;align-items:center;gap:10px;font-size:18px;color:var(--text-secondary)}
.taille button{min-width:52px;min-height:48px;font-size:20px!important}
.act{min-height:50px;font-size:calc(var(--t)*.8)!important}
.pet{font-size:calc(var(--t)*.75)!important;color:var(--text-secondary)}
.bloc{border-bottom:0.5px solid var(--border)}
.liens{padding:0 4px 12px;font-size:calc(var(--t)*.9)!important;line-height:2}
.liens a{margin-right:14px}
.rep{padding:8px 4px 16px}
.rep textarea,#apercu{width:100%;box-sizing:border-box;font-size:max(16px,calc(var(--t)*.75))!important;line-height:1.45!important;padding:8px;font-family:inherit}
.puces{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px}
.puces button{min-height:46px;font-size:calc(var(--t)*.75)!important}
.sec{font-size:calc(var(--t)*1.15)!important;font-weight:500;margin:26px 0 4px}
</style>
<div class="taille"><span>Taille du texte</span><button type="button" id="moins" aria-label="Texte plus petit">A−</button><button type="button" id="plus" aria-label="Texte plus grand">A+</button></div>
<div id="liste"></div>
<label for="apercu" class="pet" style="display:block;margin:20px 0 6px">Ton message</label>
<textarea id="apercu" rows="4" aria-describedby="etat" placeholder="Il se remplit à mesure que tu réponds"></textarea>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0 4px">
<button type="button" id="envoyer" class="act" style="background:var(--fill-primary);color:var(--on-primary)">Envoyer ↗</button>
<button type="button" id="copier" class="act"><i class="ti ti-copy" aria-hidden="true"></i> Copier</button>
</div>
<p id="etat" aria-live="polite" aria-atomic="true" class="pet" style="margin:4px 0;min-height:24px"></p>
<script>
const CLE='fiche-SUJET-AAAAMMJJ-N';
const D=[
["Titre de section","fr",[
["Sujet court","Texte complet du point.",[["Nom du lien","https://exemple.org"]]],
["Autre sujet","Texte complet, sans lien."]]]
];
const L=document.getElementById('liste'),A=document.getElementById('apercu'),E=document.getElementById('etat'),R={};let n=0,G={};
try{G=JSON.parse(localStorage.getItem(CLE)||'{}')||{};}catch(e){G={};}
function garde(){try{const o={};Object.keys(R).forEach(k=>{if(R[k].v.trim())o[k]=R[k].v;});localStorage.setItem(CLE,JSON.stringify(o));}catch(e){}}
function maj(){A.value=Object.keys(R).map(Number).sort((a,b)=>a-b).filter(k=>R[k].v.trim()).map(k=>R[k].t+' : '+R[k].v.trim()).join('\n');A.rows=Math.min(14,Math.max(4,A.value.split('\n').length+2));E.textContent='';}
D.forEach(([s,g,pts])=>{
const h=document.createElement('p');h.className='sec';h.textContent=s;L.appendChild(h);
pts.forEach(([t,x,u])=>{const k=++n;R[k]={t:t,v:typeof G[k]==='string'?G[k]:''};
const w=document.createElement('div');w.className='bloc';
const b=document.createElement('button');b.type='button';b.className='pt';
const c=document.createElement('span');c.className='nb';c.textContent=t;c.lang='fr';const d=document.createElement('div');d.textContent=x;d.lang=g;d.className='tx';b.append(c);w.append(b,d);
if(u){const q=document.createElement('div');q.className='liens';u.forEach(([a,r])=>{const l=document.createElement('a');l.href=r;l.textContent=a;q.append(l,' ');});w.appendChild(q);}
const z=document.createElement('div');z.className='rep';z.hidden=!R[k].v;b.setAttribute('aria-expanded',String(!z.hidden));
const p=document.createElement('div');p.className='puces';
const f=document.createElement('textarea');f.rows=2;f.value=R[k].v;f.placeholder='Dicte ou écris ta réponse';f.setAttribute('aria-label','Réponse : '+t);
["D'accord",'Non','Développe'].forEach(m=>{const q=document.createElement('button');q.type='button';q.textContent=m;q.onclick=()=>{f.value=f.value.trim()?m+'. '+f.value:m;R[k].v=f.value;maj();garde();};p.appendChild(q);});
f.oninput=()=>{R[k].v=f.value;maj();garde();};
z.append(p,f);w.appendChild(z);
b.onclick=()=>{z.hidden=!z.hidden;b.setAttribute('aria-expanded',String(!z.hidden));};d.onclick=()=>{if(!String(getSelection()))b.click();};
L.appendChild(w);});});
maj();if(A.value)E.textContent='Brouillon retrouvé.';
let T=22;try{T=Number(localStorage.getItem('fiche-taille'))||22;}catch(e){}
function taille(n){T=Math.min(34,Math.max(16,n));document.documentElement.style.setProperty('--t',T+'px');try{localStorage.setItem('fiche-taille',String(T));}catch(e){}}
taille(T);document.getElementById('plus').onclick=()=>taille(T+2);document.getElementById('moins').onclick=()=>taille(T-2);
function vide(){if(A.value.trim())return false;E.style.color='var(--text-danger)';E.textContent="Réponds d'abord à un point.";return true;}
function dit(m){E.style.color='var(--text-secondary)';E.textContent=m;}
A.oninput=()=>{E.textContent='';};
document.getElementById('envoyer').onclick=()=>{if(vide())return;sendPrompt(A.value.trim());};
document.getElementById('copier').onclick=async()=>{if(vide())return;let ok=false;try{await navigator.clipboard.writeText(A.value);ok=true;}catch(e){A.focus();A.select();try{ok=document.execCommand('copy');}catch(_){}}
dit(ok?'Copié.':'Copie bloquée ici : le texte est sélectionné, copie-le à la main.');};
</script>
```