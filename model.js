const all='All semesters', current='Winter 2027'
function safe(url){
 try{
 const u=new URL(url)
 return u.protocol==='https:'&&!u.username&&!u.password&&!/[?&#;](code|token|access_token|id_token|ticket|SAMLResponse|sessionid|password)=/i.test(url)
 }catch{return false}
}
function visible(items,term,q=''){
 return items.filter(x=>(term===all||x.term===all||x.term===term)&&
 [x.name,x.folder,x.url].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
}
