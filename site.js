const $=id=>document.getElementById(id)
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('links').classList.toggle('open'))
$('links').onclick=()=>{$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
if($('tabs')){
let d='全部'
function filter(){let n=0
document.querySelectorAll('.card').forEach(x=>{x.hidden=!( (d==='全部'||x.dataset.degree===d)&&(!$('field').selectedIndex||x.dataset.field===$('field').selectedIndex.toString())&&x.textContent.toLowerCase().includes($('search').value.trim().toLowerCase()));if(!x.hidden)n++})
$('count').textContent=n?'共 '+n+' 条项目记录':'未找到匹配项目，请调整筛选条件。'}
const bs=document.querySelectorAll('#tabs button')
bs.forEach(b=>b.onclick=()=>{d=b.textContent;bs.forEach(x=>x.classList.toggle('active',x===b));filter()})
$('field').onchange=$('search').oninput=filter;filter()}
