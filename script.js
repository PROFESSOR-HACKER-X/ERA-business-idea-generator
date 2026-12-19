const IDEAS={
 Food:[['Cloud Kitchen Tiffin Service','Home-style daily tiffins delivered to hostels and offices on a weekly subscription.'],['Frozen Snack Packs','Ready-to-fry frozen snacks sold to tea stalls and small cafés in bulk packs.'],['Healthy Lunch Boxes','Calorie-counted lunch boxes for office workers, ordered a day ahead on WhatsApp.']],
 Tech:[['Shop Inventory Helper','A simple phone-friendly stock and udhaar record service set up for small shops.'],['WhatsApp Order Setup','Set up catalogue, auto-replies and order sheets for local sellers on WhatsApp.'],['Old Phone Refurb Studio','Buy, repair and resell used phones with a 30-day checking warranty.']],
 Fashion:[['Custom Print Tees','Print-on-demand T-shirts with customer photos and names, no stock needed.'],['Stitching Booking Service','Home pickup and delivery for ladies stitching orders with fixed price list.'],['Thrift Clothing Store','Curated second-hand branded clothes sold through Instagram live sessions.']],
 Health:[['Home Lab Test Booking','Book lab tests with home sample collection through partner laboratories.'],['Fitness Meal Plans','Weekly diet plans plus grocery lists for people who train at home.'],['Medicine Reminder Service','Monthly medicine refill reminders and delivery for elderly customers.']],
 Education:[['Homework Help Club','Evening online homework support for school kids in small groups.'],['Spoken English Circles','Small daily speaking groups for students who understand English but cannot speak it.'],['Exam Revision Packs','Printed one-page revision sheets and guess papers for board exams.']],
 'Home Services':[['AC Service Subscription','Yearly AC cleaning and service plans for homes and small offices.'],['Water Tank Cleaning','Scheduled overhead tank cleaning with before/after photos.'],['Home Deep-Clean Team','Weekend deep-cleaning packages booked through a simple form.']]};
const $=id=>document.getElementById(id);
let current=null,favs=JSON.parse(localStorage.getItem('era-idea-favs')||'[]');
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function generate(){let sector=$('sector').value;if(sector==='Any')sector=pick(Object.keys(IDEAS));
 let audience=$('audience').value;if(audience==='Any')audience=pick(['Students','Families','Small Shops','Office Workers','Home Makers']);
 const budget=$('budget').value;const [name,desc]=pick(IDEAS[sector]);
 const steps=['Talk to 10 people from your audience ('+audience+') and confirm they would pay for this.',
  budget.startsWith('Low')?'Start with what you already own — phone, home space and free social media pages.':budget.startsWith('Medium')?'Spend first on the one tool or stock item that unlocks sales, keep the rest as backup.':'Hire one helper and set up a proper workspace before launch day.',
  'Take your first 5 paid orders, deliver extra care, and ask each customer for a review and one referral.'];
 current={name:name,desc:desc,sector:sector,audience:audience,budget:budget,steps:steps};
 $('ideaName').textContent='★ '+name;
 $('ideaDesc').textContent=desc+' Built for '+audience+' · Sector: '+sector+' · Budget: '+budget+'.';
 $('ideaSteps').innerHTML=steps.map((s,i)=>'<div class="stepLine"><b>Step '+(i+1)+' →</b> '+s+'</div>').join('');
 $('msg').textContent='';}
function renderFavs(){$('favs').innerHTML=favs.length?favs.map((f,i)=>'<div class="fav"><b>'+f.name+'</b> — '+f.desc+' <button class="ghost" data-del="'+i+'" style="padding:6px 10px;min-height:34px">Remove</button></div>').join(''):'<p class="muted">Nothing saved yet.</p>';
 $('favs').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{favs.splice(+b.dataset.del,1);localStorage.setItem('era-idea-favs',JSON.stringify(favs));renderFavs();});}
$('genBtn').onclick=generate;
$('saveBtn').onclick=()=>{if(!current){$('msg').textContent='Generate an idea first.';return;}
 if(favs.some(f=>f.name===current.name)){$('msg').textContent='That idea is already saved.';return;}
 favs.unshift(current);localStorage.setItem('era-idea-favs',JSON.stringify(favs));renderFavs();$('msg').textContent='♥ Saved to favourites.';};
$('copyBtn').onclick=async()=>{if(!current){$('msg').textContent='Generate an idea first.';return;}
 const text=current.name+'\n'+current.desc+'\nFor: '+current.audience+' · '+current.budget+'\n'+current.steps.map((s,i)=>(i+1)+'. '+s).join('\n');
 try{await navigator.clipboard.writeText(text);$('msg').textContent='✓ Idea copied.';}catch(e){$('msg').textContent='Copy blocked by the browser.';}};
generate();renderFavs();
