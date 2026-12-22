const menu=document.querySelector('.menu'),dropdown=document.querySelector('.dropdown button'),list=document.querySelector('#list'),nav=document.querySelector('nav')
function toggle(button,open){
  button.setAttribute('aria-expanded',String(open))
  if(button===menu)nav.classList.toggle('open',open)
  else list.hidden=!open
}
menu.onclick=()=>toggle(menu,!nav.classList.contains('open'))
dropdown.onclick=()=>toggle(dropdown,list.hidden)
document.addEventListener('click',e=>{
  if(!e.target.closest('.dropdown')||e.target.closest('a'))toggle(dropdown,false)
  if(!e.target.closest('nav,.menu')||e.target.closest('a'))toggle(menu,false)
})
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  if(!list.hidden){toggle(dropdown,false);dropdown.focus()}
  else if(nav.classList.contains('open')){toggle(menu,false);menu.focus()}
})
const locate=document.querySelector('.locate')
if(locate)locate.onclick=()=>{
  const out=document.querySelector('#distance')
  const fail=()=>out.textContent='Location unavailable. Call or text (270) 366-4080 to check your address.'
  if(!navigator.geolocation)return fail()
  out.textContent='Checking distance from Paducah…'
  navigator.geolocation.getCurrentPosition(({coords:c})=>{
    const r=Math.PI/180
    const a=Math.sin((c.latitude-37.08)*r/2)**2+Math.cos(37.08*r)*Math.cos(c.latitude*r)*Math.sin((c.longitude+88.62)*r/2)**2
    const miles=7918*Math.asin(Math.sqrt(a))
    out.textContent='About '+miles.toFixed(1)+' miles from downtown Paducah. '+(Math.abs(miles-45)<1+c.accuracy/1609?'Call to confirm coverage.':miles<45?'You’re in our service area!':'Outside our usual service area.')
  },fail,{timeout:10000})
}
const form=document.querySelector('form'),review=document.querySelector('#review'),message=review.querySelector('textarea')
const boxes=[...form.querySelectorAll('[name=service]')]
function resetPreview(){
  review.hidden=true
  boxes[0].setCustomValidity('')
  review.querySelector('button').textContent='Copy text'
}
form.oninput=resetPreview
const selected=document.querySelector('.detail .quote')?.dataset.service
if(selected)boxes.find(b=>b.value===selected).checked=true
form.onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(form),services=data.getAll('service')
  if(!services.length){boxes[0].setCustomValidity('Choose at least one service.');form.reportValidity();return}
  message.value="Hi Clean Edge, I’m "+data.get('customer').trim()+". Could I get a free estimate for "+services.join(', ')+" at "+data.get('town').trim()+"? "+data.get('notes').trim()
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)
  review.querySelector('a').href='sms:+12703664080'+(ios?'&':'?')+'body='+encodeURIComponent(message.value)
  review.hidden=false
  review.scrollIntoView({block:'nearest'})
  review.querySelector('a').focus({preventScroll:true})
}
review.querySelector('button').onclick=async e=>{
  try{await navigator.clipboard.writeText(message.value);e.target.textContent='Copied!'}
  catch{message.select();e.target.textContent='Select and copy'}
}
const findTown=document.querySelector('#find')
if(findTown)findTown.oninput=()=>{
  const term=findTown.value.toLowerCase().replaceAll(',','').trim()
  let matches=0
  document.querySelectorAll('.state').forEach(group=>{
    let count=0
    group.querySelectorAll('[data-terms]').forEach(link=>{
      link.hidden=!link.dataset.terms.toLowerCase().includes(term)
      if(!link.hidden)count++
    })
    matches+=count
    group.hidden=!count
  })
  document.querySelector('#matches').textContent=!term?'':matches?matches+' matching '+(matches===1?'community':'communities'):'No matching towns. Call or text us to check your address.'
}
