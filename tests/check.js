// Contrôles du Murdoku : node tests/check.js [nombre de parties générées par niveau]
// - chaque affaire de la banque 8×8 : solution valide, indices vrais, solution unique, un seul coupable
// - affaires générées en 6×6 et 7×7 : mêmes vérifications
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=html.match(/<script type="text\/plain" id="gensrc">([\s\S]*?)<\/script>/)[1];
const bank=JSON.parse(html.match(/<script type="application\/json" id="bank">([\s\S]*?)<\/script>/)[1]);
const G=new Function('module',src+';return {OBJ,ROOM_DET,evalClue,countSol,murderOK,generate,parseClue}')({});
const CODE={c:'chaise',l:'lit',t:'tapis',p:'plante',r:'table',e:'etagere'};
let fails=0;const fail=(...a)=>{fails++;console.log('ÉCHEC',...a)};

// même analyseur d'indices que la page (sert aussi à rayer les indices respectés)
const parse=(text,P)=>G.parseClue(text,P);

function checkPuzzle(P,label){
  const N=P.N;
  const rows=new Set(P.sol.map(s=>s.r)),cols=new Set(P.sol.map(s=>s.c));
  if(rows.size!==N||cols.size!==N)return fail(label,'solution : ligne ou colonne en double');
  if(P.sol.some(s=>{const o=P.obj[s.r*N+s.c];return o&&G.OBJ[o].block}))return fail(label,'quelqu\'un est sur un meuble bloquant');
  if(!G.murderOK(P.sol,P))return fail(label,'pas exactement un suspect avec la victime');
  const cl=P.clues.map(c=>({c,k:parse(c.text,P)}));
  const bad=cl.find(x=>!x.k||x.k.who.some(w=>w<0)||(('v' in x.k)&&(x.k.v==null||x.k.v<0)));
  if(bad)return fail(label,'indice illisible :',bad.c.text);
  const wrongWho=cl.find(x=>x.k.who[0]!==x.c.who);
  if(wrongWho)return fail(label,'indice rangé chez la mauvaise personne :',wrongWho.c.text);
  const lie=cl.find(x=>!G.evalClue(x.k,P.sol,P));
  if(lie)return fail(label,'indice faux :',lie.c.text);
  const n=G.countSol(cl.map(x=>x.k),P,3);
  if(n!==1)return fail(label,`${n} solutions au lieu d'une`);
  return true;
}

let ok=0;
bank.forEach((b,i)=>{
  const N=8,P={N,victim:7,rooms:[...b.rooms].map(Number),obj:[...b.obj].map(ch=>CODE[ch]||null),
    sol:b.sol.map(x=>({r:Math.floor(x/N),c:x%N})),roomName:b.roomName,people:b.people,clues:b.clues};
  if(checkPuzzle(P,`banque #${i}`))ok++;
});
console.log(`Banque 8×8 : ${ok}/${bank.length} affaires valides`);

const runs=+process.argv[2]||20;
for(const [N,d,name] of [[6,0,'Facile 6×6'],[7,1,'Moyen 7×7']]){
  let good=0,t=0,worst=0,nul=0,clues=0;
  for(let i=0;i<runs;i++){
    const s=Date.now(),P=G.generate(N,d),dt=Date.now()-s;t+=dt;worst=Math.max(worst,dt);
    if(!P){nul++;continue}
    clues+=P.clues.length;
    if(checkPuzzle(P,`${name} #${i}`))good++;
  }
  console.log(`${name} : ${good}/${runs} valides, ${nul} échecs de génération, ${(clues/Math.max(1,runs-nul)).toFixed(1)} indices en moyenne, ${Math.round(t/runs)} ms en moyenne (max ${worst} ms)`);
}
if(fails){console.log(`${fails} problème(s)`);process.exit(1)}
console.log('Tout est bon.');
