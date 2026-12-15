;(()=>{
 const by=id=>document.getElementById(id),gallery=!!by('travel')
 async function load(){
 const r=await fetch(gallery?'gallery.json':'news.json',{cache:'no-store'})
 if(!r.ok)throw Error()
 const items=await r.json()
 if(!gallery){
  function render(){
   const active=items.filter(e=>e.expires>Date.now())
   by('updates').replaceChildren()
   by('bulletins').hidden=!active.length
   for(const entry of active){
    const p=document.createElement('p')
    p.textContent=entry.text;by('updates').append(p)
   }
   if(active.length)setTimeout(render,Math.max(1,Math.min(...active.map(e=>e.expires-Date.now()))))
   if(typeof size==='function')size()
  }
  render();return
 }
 const modal=document.createElement('dialog'),large=new Image(),close=document.createElement('button')
 close.textContent='Close ×';close.onclick=()=>modal.close()
 modal.append(close,large);document.body.append(modal)
 for(const img of [large])protect(img)
 function protect(img){
  img.draggable=false
  img.oncontextmenu=e=>e.preventDefault()
  img.ondragstart=e=>e.preventDefault()
 }
 for(const kind of ['travel','cat']){
  const album=by(kind).querySelector('.album')
  const groups=new Map()
  for(const e of items.filter(e=>e.type===kind&&e.image.startsWith('data:image/jpeg;base64,'))){
   const k=kind==='cat'?'':e.place.trim().toLowerCase()
   if(!groups.has(k))groups.set(k,[])
   groups.get(k).push(e)
  }
  for(const photos of groups.values()){
   if(album.childElementCount)album.append(document.createElement('hr'))
   for(const e of photos){
    const f=document.createElement('figure'),img=new Image(),b=document.createElement('button'),cap=document.createElement('figcaption')
    img.src=e.image;img.loading='lazy';img.alt=kind==='cat'?'小狸（Xiaoli）':e.place||'Travel photo'
    protect(img);b.append(img);b.className='preview'
    b.onclick=()=>{large.src=e.image;large.alt=img.alt;modal.showModal()}
    f.append(b)
    const date=/^\d{4}-\d{2}$/.test(e.month)?new Date(e.month+'-01T12:00:00Z').toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'}):''
    cap.textContent=[kind==='travel'?e.place:'',date].filter(Boolean).join(' · ')
    f.append(cap);album.append(f)
   }
  }
 }
 }
 load().catch(()=>{if(gallery)by('notice').textContent='Photos are temporarily unavailable.'})
})()
