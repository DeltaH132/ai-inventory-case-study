const fs=require('node:fs'),assert=require('node:assert/strict');
const elements={};
function stub(){return {value:'',append(){},scrollIntoView(){},innerHTML:'',textContent:''}}
const document={getElementById(id){return elements[id]??=stub()},createElement:stub,querySelector:stub};
for(const [id,v] of Object.entries({pace:'last',delay:'2',demand:'0',sort:'gap'}))document.getElementById(id).value=v;
const scripts=file=>[...fs.readFileSync(file,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(scripts('index.html'));
eval(scripts('monday/index.html')+`
console.log($('score').innerHTML,results.slice(0,5).map(r=>[r.p.name,r.diff,r.a.total,r.b.total]),sum(results,r=>r.diff),results.filter(r=>r.diff).length);
assert.equal(P.length,17);
assert.deepEqual(P.filter(p=>p.gap===-339).map(p=>p.name),['Puffer Jacket','Wool-Blend Coat']);
for(let i=0;i<17;i++){choose(i);assert($('read').innerHTML.includes(P[i].name));assert(!$('read').innerHTML.includes('NaN'))}
group='Jackets';book();assert($('summary').innerHTML.includes('-516'));
for(const q of questions){answer(q);assert($('answer').textContent.length>35)}
for(const pace of ['avg','last','ml'])for(let d=0;d<=4;d++)for(let v=-25;v<=25;v+=5){
 $('pace').value=pace;$('delay').value=String(d);$('demand').value=v;simulate();
 for(const {p,a,b,diff} of results){
  assert(diff>=0);if(!d)assert.equal(diff,0);
  assert.equal(b.rows.at(-1).stock,p.oh+sum(b.rows,r=>r.due-r.sold));
  assert.equal(b.rate*8,b.total+sum(b.rows,r=>r.sold));
  assert.equal(sum(b.rows,r=>r.due),p.wip[0]+(d<=2?p.wip[1]:0));
 }
}
download=(f,s)=>assert.equal(s.split('\\n').length,137);$('csv').onclick();
console.log("All checks passed")
`);
