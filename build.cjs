const fs=require('fs')
const icon=name=>fs.readFileSync('node_modules/lucide-static/icons/'+name+'.svg','utf8').split('<svg')[1].replace(/^/,'<svg aria-hidden="true" ').trim()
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
const header=home=>`<header><div class="wrap bar">${logo}
<nav id="nav" aria-label="Main"><a ${home?'aria-current="page"':''} href="index.html">Home</a>
<div class="dropdown"><button aria-controls="list" aria-expanded="false">Services ${icon('chevron-down')}</button><div id="list" hidden><a href="index.html#services">All Services</a>${links}</div></div>
<a href="index.html#area">Service Area</a><a href="index.html#about">About Us</a><a href="index.html#faq">FAQ</a></nav>
<div class="actions">${call}${quote()}</div><button class="menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav">${icon('menu')}${icon('x')}</button></div></header>`
const hero=`<section class="hero"><div class="wrap"><div class="location">${pin} Paducah, Kentucky</div>
<h1>Sharp Lawns.<br><em>Clean Edges.</em></h1>
<p>Professional lawn care, landscaping and power washing within 45 miles of Paducah, KY.</p>
<div class="actions">${quote('Get a Free Estimate')}<a class="btn outline" href="${tel}">${phone}${number}</a></div>
</div></section>`
const cards=`<section id="services" class="wrap pad"><div class="label">Our Services</div><h2>What We Do</h2><div class="grid">${services.slice(0,3).map(([id,name,ic,desc])=>`<a class="card" href="${id}.html"><div class="photo"><img src="assets/${id}.webp" alt=""></div><div class="inside"><h3>${name}</h3><p>${desc}</p><strong>Explore ${name} ${arrow}</strong></div></a>`).join('')}</div><div class="extras">${extras.map(([id,name,ic])=>`<a href="${id}.html">${icon(ic)}${name}${icon("arrow-up-right")}</a>`).join("")}</div></section>`
const about=`<section id="about" class="tint"><div class="wrap pad split"><div><div class="label">About Clean Edge</div><h2>Based in Paducah, KY</h2><p>We’re a local lawn and landscape business with an eye for the little things. The strip of grass along the fence. The curve of a flower bed. The front walk you use every day.</p><p>With Clean Edge, you can ask for help with all three in one call.</p>${call}</div><div id="area"><div class="label">${pin} Service Area</div><h3>Paducah, Kentucky</h3><p>We serve properties within 45 miles of Paducah, including Lone Oak, Reidland, Mayfield, Benton and Metropolis. Near the boundary? Call to confirm your address.</p><button class="btn locate">${icon("locate-fixed")} Check My Location</button><small id="distance" role="status">Uses your current location on this device only.</small></div></div></section>`
const faq=`<section id="faq" class="pad wrap"><div class="label">FAQ</div><h2>Common Questions</h2>${[
['How do I get an estimate?','Call or text '+number+' with your location, a description of what you need and your preferred timing. We’ll discuss the details and let you know if we need to see the property.'],
['Can I request more than one service?','Yes. Include everything you’d like done in one request, from cutting the grass to cleaning the driveway.'],
['How much does lawn care cost?','Pricing depends on the size of your lawn, the height of the grass, access and how much trimming is involved. Give us a call for a quote for your property.'],
['When can you come out?','Tell us if you’re working toward a specific date. We’ll check the route and weather before confirming a visit.']
].map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</section>`
const footer=`<footer class="wrap">${logo}<div><a href="index.html#services">Services</a><a href="index.html#area">Service Area</a><a href="index.html#faq">FAQ</a></div>${call}</footer>`
function write(file,title,description,content){
const schema={"@context":"https://schema.org","@type":"LocalBusiness",name:"Clean Edge Lawn & Landscape",telephone:"+12703664080",areaServed:{"@type":"GeoCircle",geoMidpoint:{"@type":"GeoCoordinates",latitude:37.08,longitude:-88.62},geoRadius:72420},address:{"@type":"PostalAddress",addressLocality:"Paducah",addressRegion:"KY",addressCountry:"US"}}
fs.writeFileSync(file+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Clean Edge</title><meta name="description" content="${description}"><meta name="theme-color" content="#021d39">
<link rel="icon" href="assets/icon.png"><link rel="preload" href="assets/montserrat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css"><script defer src="site.js"></script>
<script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body>${header(file==='index')}<main>${content}${estimate}</main>${footer}</body></html>`.replace(/<!-- @license[^>]*-->/g,''))}
write('index','Lawn Care & Landscaping in Paducah, KY','Call Clean Edge at 270-366-4080 for lawn care, landscaping and power washing in Paducah, Kentucky.',hero+cards+about+faq)
for(const [id,name,ic,desc,headline,intro,items] of services)write(id,name+' in Paducah, KY',desc+' Call Clean Edge in Paducah, Kentucky at 270-366-4080.',`<section class="wrap split pad detail"><div><a class="back" href="index.html#services">← All Services</a><h1>${name} in Paducah, KY</h1><p>${intro}</p>${quote('Get a Free Estimate',options[services.findIndex(a=>a[0]===id)])}</div>${extras.some(a=>a[0]===id)?`<div class="symbol">${icon(ic)}</div>`:`<img src="assets/${id}.webp" alt="">`}</section><section class="tint"><div class="wrap pad"><h2>${headline}</h2><div class="grid">${items.map(([t,p])=>`<div><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>`)


