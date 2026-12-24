
function escapeHTML(value){
 return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

function renderShell(){
 const header=document.getElementById("siteHeader");
 const footer=document.getElementById("siteFooter");
 const active=document.body.dataset.page||"home";

 if(header)header.innerHTML=`
 <div class="container nav">
  <a class="brand" href="index.html">
   <span class="brand-mark">K</span>
   <span>Kaam<span class="brand-light">Connect</span></span>
  </a>

  <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>

  <div class="nav-links">
   <a class="${active==="home"?"active":""}" href="index.html">Home</a>
   <a class="${active==="services"?"active":""}" href="services.html">Services</a>
   <a class="${active==="providers"?"active":""}" href="providers.html">Find Providers</a>
   <a href="my-bookings.html">My Bookings</a>
   <a href="index.html#how">How It Works</a>
   <a class="${active==="about"?"active":""}" href="about.html">About</a>
   <a class="${active==="contact"?"active":""}" href="contact.html">Contact</a>
  </div>

  <div class="nav-actions">
   <a class="btn btn-small" href="register.html">Join as Provider</a>
   <a class="login-link" href="login.html">Login</a>
   <a class="login-link" href="customer-register.html">Register</a>
  </div>
 </div>`;

 if(footer)footer.innerHTML=`
 <div class="container">
  <div class="footer-grid">
   <div>
    <a class="brand footer-brand" href="index.html">
     <span class="brand-mark">K</span>
     <span>Kaam<span class="brand-light">Connect</span></span>
    </a>
    <p>Connecting Faisalabad with trusted local skills, one service at a time.</p>
   </div>

   <div>
    <h4>Explore</h4>
    <a href="services.html">Services</a>
    <a href="providers.html">Professionals</a>
    <a href="index.html#how">How it works</a>
   </div>

   <div>
    <h4>Popular areas</h4>
    <span>D Ground</span>
    <span>Madina Town</span>
    <span>Peoples Colony</span>
   </div>

   <div>
    <h4>Get in touch</h4>
    <a href="contact.html">Contact us</a>
    <span>Faisalabad, Pakistan</span>
    <span>University demonstration project</span>
   </div>
  </div>

  <div class="footer-bottom">
   <span>© 2026 KaamConnect. Demonstration project.</span>
   <span>Made for Faisalabad ♡</span>
  </div>
 </div>`;
}

function setupMenu(){
 const btn=document.querySelector(".menu-toggle");
 if(!btn)return;

 btn.addEventListener("click",()=>{
  const open=btn.getAttribute("aria-expanded")!=="true";
  btn.setAttribute("aria-expanded",String(open));
  document.querySelector(".nav-links")?.classList.toggle("open",open);
  document.querySelector(".nav-actions")?.classList.toggle("open",open);
 });
}

function setupToast(){
 window.toast=(msg)=>{
  const el=document.getElementById("toast");
  if(!el)return;
  el.textContent=msg;
  el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2600);
 };
}

function setupSearch(){
 const form=document.getElementById("searchForm");

 if(form)form.addEventListener("submit",e=>{
  e.preventDefault();
  const q=document.getElementById("serviceSearch").value;
  const area=document.getElementById("areaSearch").value;
  location.href=`providers.html?q=${encodeURIComponent(q)}&area=${encodeURIComponent(area)}`;
 });

 document.querySelectorAll("[data-category]").forEach(el=>
  el.addEventListener("click",()=>{
   location.href=`providers.html?category=${encodeURIComponent(el.dataset.category)}`;
  })
 );
}

function setupProviderFilters(){
 const input=document.getElementById("providerFilter");
 const area=document.getElementById("areaFilter");

 if(!input&&!area)return;

 const params=new URLSearchParams(location.search);

 if(input)input.value=params.get("q")||params.get("category")||"";
 if(area)area.value=params.get("area")||"";

 const run=()=>renderProviders("providerGrid",{
  term:input?.value||"",
  area:area?.value||""
 });

 input?.addEventListener("input",run);
 area?.addEventListener("change",run);
 run();
}

function renderServices(){
 const grid=document.getElementById("allCategories");
 if(!grid)return;

 const items=[
  ["Electrician","Wiring, switches and installations","⚡"],
  ["Plumber","Leaks, fittings and water systems","🔧"],
  ["AC Repair","Cooling, maintenance and repair","❄️"],
  ["Carpenter","Furniture and woodwork","🪚"],
  ["Painter","Interior and exterior painting","🎨"],
  ["Home Cleaning","Regular and deep cleaning","🧹"],
  ["Beauty Services","At-home personal care","✨"],
  ["Computer Repair","Laptop and desktop support","💻"],
  ["Home Tutor","Academic support at home","📚"],
  ["Tailoring","Stitching and alterations","🧵"]
 ];

 grid.innerHTML=items.map(x=>`
  <button class="category-card" data-category="${x[0]}">
   <div style="height:105px;background:var(--mint);display:grid;place-items:center;font-size:2.6rem;margin:0 -18px 15px">${x[2]}</div>
   <strong>${x[0]}</strong>
   <small>${x[1]}</small>
  </button>
 `).join("");

 setupSearch();
}

function renderProviderDetail(){
 const target=document.getElementById("providerDetail");
 if(!target)return;

 const p=DB.getProvider(new URLSearchParams(location.search).get("id"));

 if(!p){
  target.innerHTML='<div class="empty-state"><h3>Provider not found</h3><a class="btn" href="providers.html">Browse providers</a></div>';
  return;
 }

 // Pending or rejected providers must not be accessible to customers.
 if(p.approvalStatus && p.approvalStatus!=="Approved"){
  target.innerHTML='<div class="empty-state"><h3>Profile not available</h3><p>This provider profile is awaiting approval or is unavailable.</p><a class="btn" href="providers.html">Browse providers</a></div>';
  return;
 }

 target.innerHTML=`
 <div class="profile-layout">
  <div>
   <img class="profile-cover" src="${p.image}" alt="${escapeHTML(p.name)}">

   <div class="panel" style="margin-top:18px">
    <h2>About this professional</h2>
    <p>${escapeHTML(p.description)}</p>

    <div class="profile-facts">
     <div class="fact"><strong>${p.experience} years</strong><small>Experience</small></div>
     <div class="fact"><strong>${p.rating||"New"} ★</strong><small>${p.reviews} reviews</small></div>
     <div class="fact"><strong>${escapeHTML(p.area)}</strong><small>Service area</small></div>
     <div class="fact"><strong>${escapeHTML(p.category)}</strong><small>Category</small></div>
    </div>

    <p class="small-note">Sample demonstration profile. Contact details are fictional.</p>
   </div>
  </div>

  <aside class="panel">
   <span class="pill">${p.verified?"✓ Verified demo profile":"Community provider"}</span>
   <h2 style="margin-top:15px">${escapeHTML(p.name)}</h2>
   <p>${escapeHTML(p.person)} · ${escapeHTML(p.category)}</p>
   <p>📍 ${escapeHTML(p.area)}, Faisalabad</p>
   <p>☎ ${escapeHTML(p.phone)}</p>
      <a class="btn" style="width:100%;margin-top:10px"
      href="https://wa.me/92${String(p.phone||"").replace(/\D/g,"").replace(/^0/,"")}"
      target="_blank" rel="noopener">
      Message on WhatsApp
   </a>

   <a class="btn" style="width:100%;margin-top:10px"
      href="tel:${String(p.phone||"").replace(/\s/g,"")}">
      Call Provider
   </a>
   <a class="btn" style="width:100%;margin-top:12px" href="booking.html?provider=${encodeURIComponent(p.id)}">Request a booking ↗</a>
  </aside>
 </div>`;
}

document.addEventListener("DOMContentLoaded",()=>{
 renderShell();
 setupMenu();
 setupToast();
 setupSearch();
 setupProviderFilters();
 renderServices();
 renderProviderDetail();

 if(document.getElementById("providerGrid")&&!document.getElementById("providerFilter")){
  renderProviders();
 }

 handleProviderForm();
 handleCustomerForm();
handleLoginForm();
 handleBookingForm();
 handleContactForm();
 handleReviewForm();
});
