const fs=require('fs')
const icons=require('./icons.json')
const icon=name=>icons[name]
const arrow=icon('arrow-right'),phone=icon('phone'),pin=icon('map-pin')
const number='(270) 366-4080',tel='tel:+12703664080'
const services=[
['lawn','Lawn Care','grass','Lawn mowing, trimming and edging for a tidy lawn from the front walk to the back fence.','A clean cut goes all the way to the fence.','Tell us how often you’d like your grass cut and where the mower needs a little extra help. Mention gates, steep spots or anything else that affects access.',[
['Mowing','An even cut across the open lawn, including the front, sides and back of your property.'],['Trimming','A closer cut around trees, fence posts and the corners a mower can’t reach.'],['Edging','A defined line where the lawn meets driveways and sidewalks.']]],
['landscape','Landscaping','shrub','Bed cleanups, fresh mulch, shaped shrubs and defined beds that bring the front of your home together.','Give your flower beds a fresh start.','Whether a single bed has grown over or the whole front yard needs attention, tell us which plants you want to keep and what you would like to change.',[
['Bed cleanup','Clear leaves, weeds and debris so the plants you want to see stand out.'],['Mulching','Refresh the mulch around plants and along bed borders.'],['Shrub trimming','Shape overgrown shrubs and open up the space around walkways and windows.']]],
['wash','Power Washing','droplets','Pressure washing lifts built-up dirt on driveways, patios and walkways.','A cleaner path to your front door.','Tell us about the surface, the size of the area and any stains you’ve noticed. We’ll discuss the right approach for the material before getting started.',[
['Driveways','Remove surface grime that builds up where you park and turn in.'],['Walkways','Clean the concrete path between your driveway and front steps.'],['Patios','Freshen up outdoor seating areas before your next backyard gathering.']]]
]
const logo='<a class="logo" href="index.html" aria-label="Clean Edge home"><img width="620" height="269" src="assets/logo.webp" alt="Clean Edge Lawn & Landscape | Cleaning Services"></a>'
const call='<a class="call" href="'+tel+'">'+phone+number+'</a>'
const extras=[
['seasonal-cleanups','Leaf & Seasonal Cleanups','leaf','Clear the leaves, sticks and old growth that collect in your yard as the seasons change.','Where should we start?','Tell us where debris has collected and whether you need a spring reset or a fall leaf cleanup.',['Leaf removal|Clear fallen leaves from the lawn and around fences.','Flower beds|Remove debris between shrubs and along borders.','Storm litter|Let us know about twigs and small fallen branches.']],
['aeration','Aeration & Overseeding','sprout','Open up compacted soil and fill in thin patches with fresh seed.','Help your lawn fill in.','Tell us where grass is thinning, how much sun it gets and whether the ground feels hard underfoot.',['Aeration|Remove small plugs to open up compacted areas.','Overseeding|Spread grass seed across sparse sections of existing turf.','Aftercare|Ask about watering and when to resume mowing.']],
['fertilization','Fertilization & Weed Control','flower-2','Target weeds and feed your lawn as it grows.','What does your lawn need?','Describe the problem areas and share any recent treatments when requesting an estimate.',['Lawn assessment|Point out yellowing, patchy growth or spreading weeds.','Fertilization|Discuss a feeding schedule suited to your lawn.','Weed control|Identify problem spots and plan targeted treatment.']],
['mulch-rock','Mulch & Rock Installation','mountain','Give garden beds a finished look with a new layer of mulch or decorative stone.','Choose a finish for your beds.','Let us know the approximate bed dimensions and which material you have in mind.',['Bed preparation|Define edges and clear loose debris.','Mulch|Refresh the color and coverage of planted beds.','Decorative rock|Add stone to borders and low-maintenance areas.']],
['shrub-trimming','Shrub Trimming','trees','Restore the shape of overgrown shrubs and hedges.','Make room along paths and porches.','Tell us how many shrubs you have, how tall they are and the shape you’d like.',['Hedges|Tidy uneven tops and sides.','Foundation plants|Trim around windows and entrances.','Walkways|Cut back branches that reach into paths.']],
['hardscaping','Pavers & Small Hardscaping','brick-wall','Connect outdoor spaces with a new path, border or small paved area.','Plan your next outdoor project.','Send the approximate dimensions and a photo of the space so we can discuss the scope.',['Paths|Connect a gate or patio to the rest of the yard.','Borders|Give planted beds a durable edge.','Paver pads|Create a small, level area for outdoor seating.']],
['snow-removal','Snow Removal','snowflake','Clear the snow from the routes you use to get in and out of your property.','Get ready for winter weather.','Tell us what needs clearing, the size of the area and when you need access. Confirm availability before a storm.',['Driveways|Clear a path out to the road.','Sidewalks|Make space for foot traffic.','Entrances|Include the route to your front door.']]
].map(a=>[...a.slice(0,-1),a.at(-1).map(x=>x.split('|'))])
services.push(...extras)
const options=['Lawn Mowing & Trimming','Landscaping & Bed Cleanups','Power Washing',...extras.map(a=>a[1]),'Something else']
const estimate=`<section id="estimate" class="pad"><div class="wrap split"><div><div class="label">Get in touch</div><h2>Get a Free Estimate</h2><p>Call or text Clean Edge. Tell us where you’re located and what you’d like us to take care of.</p>${call}<p><a href="sms:+12703664080">Text us directly →</a></p></div>
<form><div class="row"><label>Your name<input required autocomplete="name" name="customer" maxlength="70"></label><label>Town or address<input name="town" required maxlength="120"></label></div>
<fieldset><legend>What do you need?</legend>${options.map(s=>`<label><input type="checkbox" name="service" value="${s}">${s}</label>`).join('')}</fieldset>
<label>Project details (optional)<textarea name="notes" rows="2" maxlength="400" placeholder="Yard size, timing or anything else"></textarea></label>
<button class="btn" type="submit">Prepare Estimate Request ${arrow}</button><small>Review your message before sending it by text.</small>
<div id="review" hidden><label>Your text to ${number}<textarea rows="4" readonly></textarea></label><div class="actions"><a class="btn">Open Messages</a><button type="button">Copy text</button></div><small role="status">Press send in your messaging app to finish. On desktop, you can copy the text and send it from your phone.</small></div></form></div></section>`

const quote=(label='Free Estimate',service='')=>'<a class="btn quote" data-service="'+service+'" href="#estimate">'+label+arrow+'</a>'
const links=services.map(([id,name])=>'<a href="'+id+'.html">'+name+'</a>').join('')
const areas=require('./areas.json')
const names={KY:'Kentucky',IL:'Illinois',MO:'Missouri',TN:'Tennessee'}
const place=c=>c.name+', '+c.state
const slug=c=>place(c).toLowerCase().replaceAll(',','').replaceAll(' ','-')
const url=c=>'service-areas/'+slug(c)+'.html'

const cityGroup=state=>`<div class="group-${state}"><strong>${names[state]}</strong><div>${areas.filter(c=>c.state===state).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<a href="${url(c)}">${c.name}</a>`).join('')}</div></div>`
const areaMenu=`<div class="dropdown area-menu"><button aria-controls="area-list" aria-expanded="false">Service Areas ${icon('chevron-down')}</button>
<div id="area-list" hidden><a class="all-areas" href="service-areas/index.html">All Service Areas ${arrow}</a>
<div class="city-groups">${cityGroup('KY')}${cityGroup('IL')}<div>${cityGroup('MO')}${cityGroup('TN')}</div></div></div></div>`
const header=home=>`<header><div class="wrap bar">${logo}
<nav id="nav" aria-label="Main"><a ${home?'aria-current="page"':''} href="index.html">Home</a>
<div class="dropdown"><button aria-controls="list" aria-expanded="false">Services ${icon('chevron-down')}</button><div id="list" hidden><a href="index.html#services">All Services</a>${links}</div></div>
${areaMenu}<a href="index.html#about">About Us</a><a href="index.html#faq">FAQ</a></nav>
<div class="actions">${call}${quote()}</div><button class="menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav">${icon('menu')}${icon('x')}</button></div></header>`
const hero=`<section class="hero"><div class="wrap"><div class="location">${pin} Paducah, Kentucky</div>
<h1>Sharp Lawns.<br><em>Clean Edges.</em></h1>
<p>Professional lawn care, landscaping and power washing within 45 miles of Paducah, KY.</p>
<div class="actions">${quote('Get a Free Estimate')}<a class="btn outline" href="${tel}">${phone}${number}</a></div>
</div></section>`
const cards=`<section id="services" class="wrap pad"><div class="label">Our Services</div><h2>What We Do</h2><div class="grid">${services.slice(0,3).map(([id,name,ic,desc])=>`<a class="card" href="${id}.html"><div class="photo"><img src="assets/${id}.webp" alt=""></div><div class="inside"><h3>${name}</h3><p>${desc}</p><strong>Explore ${name} ${arrow}</strong></div></a>`).join('')}</div><div class="extras">${extras.map(([id,name,ic])=>`<a href="${id}.html">${icon(ic)}${name}${icon("arrow-up-right")}</a>`).join("")}</div></section>`
const about=`<section id="about" class="tint"><div class="wrap pad split"><div><div class="label">About Clean Edge</div><h2>Based in Paducah, KY</h2><p>We’re a local lawn and landscape business with an eye for the little things. The strip of grass along the fence. The curve of a flower bed. The front walk you use every day.</p><p>With Clean Edge, you can ask for help with all three in one call.</p>${call}</div><div id="area"><div class="label">${pin} Service Area</div><h3>Paducah, Kentucky</h3><p>We serve properties within 45 miles of Paducah, including Lone Oak, Reidland, Mayfield, Benton and Metropolis. Near the boundary? Call to confirm your address.</p><p><a class="back" href="service-areas/index.html">View all service areas &amp; city pages →</a></p><button class="btn locate">${icon("locate-fixed")} Check My Location</button><small id="distance" role="status">Uses your current location on this device only.</small></div></div></section>`
const faq=`<section id="faq" class="pad wrap"><div class="label">FAQ</div><h2>Common Questions</h2>${[
['How do I get an estimate?','Call or text '+number+' with your location, a description of what you need and your preferred timing. We’ll discuss the details and let you know if we need to see the property.'],
['Can I request more than one service?','Yes. Include everything you’d like done in one request, from cutting the grass to cleaning the driveway.'],
['How much does lawn care cost?','Pricing depends on the size of your lawn, the height of the grass, access and how much trimming is involved. Give us a call for a quote for your property.'],
['When can you come out?','Tell us if you’re working toward a specific date. We’ll check the route and weather before confirming a visit.']
].map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</section>`
const footer=`<footer class="wrap">${logo}<div><a href="index.html#services">Services</a><a href="service-areas/index.html">Service Areas</a><a href="index.html#faq">FAQ</a></div>${call}</footer>`
function write(file,title,description,content,city){
const schema={"@context":"https://schema.org","@type":"LocalBusiness",name:"Clean Edge Lawn & Landscape",telephone:"+12703664080",areaServed:{"@type":"GeoCircle",geoMidpoint:{"@type":"GeoCoordinates",latitude:37.08,longitude:-88.62},geoRadius:72420},address:{"@type":"PostalAddress",addressLocality:"Paducah",addressRegion:"KY",addressCountry:"US"}}
if(city && city.name!=='Cape Girardeau')schema.areaServed={ '@type':'Place',name:city.name+', '+city.state }
const page=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Clean Edge</title><meta name="description" content="${description}"><meta name="theme-color" content="#021d39">
<link rel="icon" href="assets/icon.png"><link rel="preload" href="assets/montserrat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css"><script defer src="site.js"></script>
<script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body>${header(file==='index')}<main>${content}${estimate}</main>${footer}</body></html>`.replace(/<!-- @license[^>]*-->/g,'')
const local=page.replace('name="town"', 'name="town" value="'+(city?city.name+', '+city.state:'')+'"')
fs.writeFileSync(file+'.html',file.startsWith('service-areas/')?local.replace(/(href|src)="(?!#|tel:|sms:|https?:)/g,'$1="../').replace('aria-controls="area-list"','aria-current="true" aria-controls="area-list"'):local)
}
write('index','Lawn Care & Landscaping in Paducah, KY','Call Clean Edge at 270-366-4080 for lawn care, landscaping and power washing in Paducah, Kentucky.',hero+cards+about+faq)
for(const [id,name,ic,desc,headline,intro,items] of services)write(id,name+' in Paducah, KY',desc+' Call Clean Edge in Paducah, Kentucky at 270-366-4080.',`<section class="wrap split pad detail"><div><a class="back" href="index.html#services">← All Services</a><h1>${name} in Paducah, KY</h1><p>${intro}</p>${quote('Get a Free Estimate',options[services.findIndex(a=>a[0]===id)])}</div>${extras.some(a=>a[0]===id)?`<div class="symbol">${icon(ic)}</div>`:`<img src="assets/${id}.webp" alt="">`}</section><section class="tint"><div class="wrap pad"><h2>${headline}</h2><div class="grid">${items.map(([t,p])=>`<div><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>`)



const areaLink=c=>`<a href="${url(c)}">${place(c)} ${arrow}</a>`
const directory='service-areas/index.html'
const mapLabels={'Cape Girardeau':[0,27],'Paducah':[22,-10],'Anna':[0,-12],'Murray':[0,27],'Princeton':[0,-14],'Mayfield':[0,26],'Metropolis':[-11,-3],'Benton':[14,6],'Charleston':[0,27],'Marion':[0,-14],'Fulton':[-14,6],'Vienna':[11,6]}
const map=`<figure><svg class="region" viewBox="0 0 640 530" aria-label="Service radius around Paducah"><image href="assets/coverage.svg" width="640" height="530"/>${areas.map(c=>{
const offset=mapLabels[c.name], [dx,dy]=offset||[0,0]
return `<a href="${url(c)}" aria-label="${place(c)}"><title>${place(c)}</title><circle cx="${c.x}" cy="${c.y}" r="${offset?7:4}" fill="${c.name==='Cape Girardeau'?'#cf6815':c.name==='Paducah'?'#579406':'#006dc4'}" stroke="white" stroke-width="1.5"/>${offset?`<text x="${c.x+dx}" y="${c.y+dy}" text-anchor="${dx<0?'end':dx>0?'start':'middle'}">${c.name}</text>`:''}</a>`
}).join('')}</svg><figcaption>Dashed line shows 45 miles from Paducah. City data by <a href="https://simplemaps.com/data/us-cities">SimpleMaps</a>.</figcaption></figure>`
const hub=`<section class="wrap pad split detail hub"><div><div class="label">${pin} Service Areas</div><h1>Where We Work</h1><p>Clean Edge serves homes and businesses within 45 miles of downtown Paducah, Kentucky. The circle shows straight-line distance. Driving routes can be longer, especially across the rivers.</p><p>In <a class="back" href="${url(areas.find(c=>c.name==='Cape Girardeau'))}">Cape Girardeau, MO</a>? Contact us to check availability beyond our usual route.</p><button class="btn locate">${icon('locate-fixed')} Check My Location</button><small id="distance" role="status">Use this at the property. Your location stays on this device.</small></div>${map}</section>
<section class="tint"><div class="wrap pad towns"><h2>Find Your Community</h2><label>Search by city, county or state<input type="search" id="find" placeholder="Try Murray or McCracken" autocomplete="off"></label><p role="status" id="matches"></p>
${Object.entries(names).map(([state,name])=>`<section class="state"><h3>${name}</h3><div class="extras">${areas.filter(c=>c.state===state).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<a data-terms="${c.name} ${c.state} ${c.county} County ${name}" href="${url(c)}"><span>${c.name}<small>${c.name==='Cape Girardeau'?'By request':c.county+' County'}</small></span>${arrow}</a>`).join('')}</div></section>`).join('')}
<p>Don’t see your town? Call or text <a href="${tel}">${number}</a> with your address to check coverage.</p></div></section>`
fs.mkdirSync('service-areas',{recursive:true})
write('service-areas/index','Lawn Care Service Areas Near Paducah, KY','Check the Clean Edge 45-mile service area, browse towns by state and request a free lawn care estimate.',hub)
for(const c of areas){
 const [,service,,desc]=services.find(s=>s[0]===c.focus)
 const near=areas.filter(n=>n!==c).sort((a,b)=>Math.hypot(c.x-a.x,c.y-a.y)-Math.hypot(c.x-b.x,c.y-b.y)).slice(0,3)
 const cape=c.name==='Cape Girardeau'
 const photo=['wash','hardscaping'].includes(c.focus)?'wash':['lawn','aeration','fertilization'].includes(c.focus)?'lawn':'landscape'
 const body=`<section class="wrap pad split detail city"><div><a class="back" href="${directory}">← All Service Areas</a><h1>Lawn Care in ${place(c)}</h1><div class="county">${pin} ${c.county} County, ${names[c.state]}</div><p>${cape?'Ask about lawn care, landscaping and power washing by appointment in Cape Girardeau.': 'Get a free estimate for mowing, landscaping or power washing in '+c.name+'. Include your street address so we can plan the route from Paducah.'}</p>${quote(cape?'Check Availability':'Get a Free Estimate')}</div><img src="assets/${photo}.webp" alt=""></section>
<section class="tint"><div class="wrap pad split citynote"><div><div class="label">Planning your visit</div><h2>${c.heading}</h2><p>${c.copy}</p>${call}</div><div><h3>${service}</h3><p>${desc}</p><a class="back" href="${c.focus}.html">Explore ${service} →</a></div></div></section>
<section class="wrap pad"><h2>Services in ${c.name}</h2><div class="extras">${services.map(([id,name],i)=>`<a href="${id}.html">${options[i]} ${arrow}</a>`).join('')}</div><h3 class="near">Nearby Communities</h3><div class="extras">${near.map(areaLink).join('')}</div></section>`
 write(url(c).slice(0,-5),'Lawn Care & Landscaping in '+place(c),(cape?'Check availability for ':'Get a free estimate for ')+'lawn mowing, landscaping and power washing in '+place(c)+'. Call or text Clean Edge at '+number+'.',body,c)
}

