
function providerCard(p){
 return `<article class="provider-card">
  <img src="${p.image}" alt="${escapeHTML(p.category)} service provider" onerror="this.src='https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80'">
  <div class="provider-content"><div class="provider-top"><div><h3>${escapeHTML(p.name)}</h3><span class="small-note">${escapeHTML(p.category)}</span></div>${p.verified?'<span class="verified">✓ Verified</span>':''}</div>
  <div class="provider-meta">📍 ${escapeHTML(p.area)}, Faisalabad · ${p.experience} years experience</div>
  <p>${escapeHTML(p.description)}</p><div class="provider-bottom"><span class="rating">★ ${p.rating ? p.rating : "New"} <span class="muted">(${p.reviews} reviews)</span></span><a class="text-link" href="provider-details.html?id=${encodeURIComponent(p.id)}">View profile ↗</a></div></div></article>`;
}

function renderProviders(targetId="providerGrid",filters={}){
 const target=document.getElementById(targetId);
 if(!target)return;

 const term=(filters.term||"").toLowerCase();
 const area=filters.area||"";
 const category=filters.category||"";

 const list=DB.allProviders().filter(p=>
  (!p.approvalStatus || p.approvalStatus==="Approved") &&
  (!term || [p.name,p.category,p.description,p.area].join(" ").toLowerCase().includes(term)) &&
  (!area || p.area===area) &&
  (!category || p.category.toLowerCase()===category.toLowerCase())
 );

 target.innerHTML=list.length
  ?list.map(providerCard).join("")
  :'<div class="empty-state"><h3>No professionals found</h3><p>Try another service or locality.</p></div>';
}
