
let people=[];
function add(){
  const name=document.getElementById('name'), amt=document.getElementById('amt');
  const val=parseFloat(amt.value);
  if(!name.value.trim()||isNaN(val)) return;
  people.push({name:name.value.trim(), amt:val});
  name.value=''; amt.value=''; render();
}
function remove(i){ people.splice(i,1); render(); }
function render(){
  const total=people.reduce((s,p)=>s+p.amt,0);
  document.getElementById('list').innerHTML=people.map((p,i)=>`
    <li style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border)">
      <span>${p.name}</span><span>$${p.amt.toFixed(2)}</span>
      <button class="secondary" onclick="remove(${i})" style="padding:2px 8px">✕</button>
    </li>`).join('');
  document.getElementById('total').textContent='Total: $'+total.toFixed(2);
}
render();
