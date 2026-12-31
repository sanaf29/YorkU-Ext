const $=id=>document.getElementById(id), dialog=document.querySelector('dialog')
let items=[],term=current,dark=false,student='',manage=false,editing
function button(parent,text,title,fn){
 const b=document.createElement('button')
 b.textContent=text;b.title=title;b.onclick=fn;parent.append(b);return b
}
function save(){
 chrome.storage.local.set({items,term,dark,student}).catch(()=>alert('Could not save changes. Check Chrome storage.'))
 render()
}
function launch(rows){
 if(!rows.length||rows.length>10&&!confirm('Open '+rows.length+' tabs?'))return
 rows.forEach((x,i)=>{if(safe(x.url))chrome.tabs.create({url:x.url,active:i===rows.length-1})})
}
function edit(x){
 editing=x
 $('heading').textContent=x?'Edit shortcut':'New shortcut'
 for(const k of ['name','url','folder'])$(k).value=x?.[k]??''
 $('semester').value=x?.term??term
 $('star').checked=x?.star??false
 dialog.showModal();$('name').focus()
}
document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const [name,url,folder,t]=['name','url','folder','semester'].map(k=>$(k).value.trim())
 if(!name||!folder||!t||!safe(url))return alert('Use a permanent HTTPS address and fill in every field.')
 const x={name,url,folder,term:t,star:$('star').checked}
 if(editing)items[items.indexOf(editing)]=x
 else items.push(x)
 if(t!==all)term=t
 $('search').value='';dialog.close();save()
}
function render(){
 document.body.classList.toggle('dark',dark)
 $('hello').textContent=(student?'Hi, '+student+'!':'Hi! Add your name ✎')+' · '+new Date().toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric'})
 $('theme').textContent=dark?'☀':'☾'
 $('manage').textContent=manage?'Done':'Manage'
 const terms=new Set([current,all,...items.map(x=>x.term)])
 if(!terms.has(term))term=current
 for(const id of ['term','terms'])$(id).replaceChildren(...Array.from(terms,t=>new Option(t,t)))
 $('term').value=term
 $('folders').replaceChildren(...Array.from(new Set(['Academics','Student services',...items.map(x=>x.folder)]),f=>new Option(f,f)))
 const daily=visible(items,term).filter(x=>x.star)
 $('daily').disabled=!daily.length
 $('daily').textContent=daily.length?'★ Open daily tabs ('+daily.length+')':'☆ Star a shortcut for daily tabs'
 $('daily').onclick=()=>launch(daily)
 const rows=visible(items,term,$('search').value),list=$('list')
 list.replaceChildren()
 if(!rows.length)list.textContent=items.length?'No shortcuts here. Try another search or semester.':'Choose ＋ Add to save your first York link.'
 for(const [folder,group] of Map.groupBy(rows,x=>x.folder)){
 const head=document.createElement('div'),h=document.createElement('h2'),box=document.createElement('section')
 head.className='row group';h.textContent=folder;head.append(h)
 button(head,'Open '+group.length+' ↗','Open displayed links',()=>launch(group))
 list.append(head,box)
 group.forEach((x,i)=>{
 const row=document.createElement('article');box.append(row)
 const link=button(row,x.name+(term===all&&x.term!==all?' · '+x.term:''),x.url,()=>launch([x]))
 const icon=document.createElement('b');icon.textContent=x.name.slice(0,1).toUpperCase();link.prepend(icon)
 if(manage){
 for(const d of [-1,1])button(row,d<0?'↑':'↓','Move shortcut',()=>{
 const a=items.indexOf(x),b=items.indexOf(group[i+d])
 ;[items[a],items[b]]=[items[b],items[a]];save()
 }).disabled=!group[i+d]
 button(row,'Edit','Edit shortcut',()=>edit(x))
 button(row,'×','Remove shortcut',()=>{if(confirm('Remove '+x.name+'?')){items=items.filter(y=>y!==x);save()}})
 }else button(row,x.star?'★':'☆','Toggle daily tabs',()=>{x.star=!x.star;save()})
 })
 }
}
chrome.storage.local.get(null).then(data=>{
 items=data.items??[['eClass','https://eclass.yorku.ca/'],['York Libraries','https://www.library.yorku.ca/'],['York University','https://www.yorku.ca/']].map(([name,url],i)=>({name,url,folder:i===2?'Campus':'Academics',term:all,star:i===0}))
 term=data.term??current;dark=data.dark??false;student=data.student??''
 $('term').onchange=e=>{term=e.target.value;save()}
 $('hello').onclick=()=>{
 const n=prompt('What should York Hub call you?',student)
 if(n!==null){student=n.trim().slice(0,30);save()}
 }
 $('theme').onclick=()=>{dark=!dark;save()}
 $('manage').onclick=()=>{manage=!manage;render()}
 $('search').oninput=render
 $('add').onclick=()=>edit(null)
 $('close').onclick=()=>dialog.close()
 render()
})
