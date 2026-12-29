/* ARUVI demo build — follows prompts.md / pseudocode.md from alagappan567/aruvi-saree
   One bag + wishlist for the whole page (pseudocode 19). No data is stored. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- toast + bag + wishlist ---------- */
let toastTimer;
function clothOpen(el){ if(!el) return; el.classList.remove("cloth-play"); void el.offsetWidth; el.classList.add("cloth-play"); }
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
const bag = [], wishlist = new Set();
function addToBag(name, price, note = "", qty = 1){
  const ex = bag.find(i => i.name === name && i.note === note);
  if (ex) ex.qty = (ex.qty || 1) + qty;
  else bag.push({ name, price, note, qty, id: Date.now() + Math.random() });
  renderBag(); toast(`Added to bag — ${name}`);
  const b = $("#bagCount"); b.animate([{transform:"scale(1.6)"},{transform:"scale(1)"}], {duration:350});
}
function toggleWish(name){
  if (wishlist.has(name)) { wishlist.delete(name); toast(`Removed from wishlist — ${name}`); }
  else { wishlist.add(name); toast(`Saved to wishlist — ${name}`); }
  $("#wishCount").textContent = wishlist.size;
  const esc = s => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  $$(`[data-wish="${esc(name)}"]`).forEach(b => b.classList.toggle("on", wishlist.has(name)));
}
function renderBag(){
  $("#bagCount").textContent = bag.reduce((a,i) => a + (i.qty || 1), 0);
  const ul = $("#bagItems"); ul.innerHTML = "";
  bag.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<span><b></b><small></small><span class="qty-mini"><button class="minus" aria-label="Decrease">−</button><b class="q"></b><button class="plus" aria-label="Increase">+</button></span></span><span><b class="amt"></b> <button class="rm" aria-label="Remove">✕</button></span>`;
    li.querySelector("b").textContent = item.name;
    li.querySelector("small").textContent = item.note || "ARUVI demo silk";
    li.querySelector(".q").textContent = item.qty || 1;
    li.querySelector(".amt").textContent = inr(item.price * (item.qty || 1));
    li.querySelector(".plus").onclick = () => { item.qty = (item.qty || 1) + 1; renderBag(); };
    li.querySelector(".minus").onclick = () => { item.qty = (item.qty || 1) - 1; if (item.qty < 1) bag.splice(bag.indexOf(item),1); renderBag(); };
    li.querySelector(".rm").onclick = () => { bag.splice(bag.indexOf(item),1); renderBag(); };
    ul.appendChild(li);
  });
  $("#bagEmpty").hidden = bag.length > 0;
  const tot = bag.reduce((a,i) => a + i.price * (i.qty || 1), 0);
  $("#bagTotal").textContent = inr(tot);
  const hint = $("#bagShipHint"); if (hint) hint.innerHTML = tot >= 999 ? "✓ <b>Free shipping unlocked</b>" : `Add <b>${inr(999 - tot)}</b> more for free shipping`;
}
$("#bagBtn").onclick = () => $("#bagDrawer").hidden = false;
$("#bagClose").onclick = () => $("#bagDrawer").hidden = true;
$("#wishBtn").onclick = () => toast(wishlist.size ? `Wishlist: ${[...wishlist].join(" · ")}` : "Wishlist is empty — tap ♡ on any saree");
$("#checkoutBtn").onclick = () => { if (!bag.length) return toast("Your bag is empty"); $("#bagDrawer").hidden = true; openCheckout(); };

/* ---------- opening (prompt 4) ---------- */
(function opening(){
  const el = $("#opening"); if (!el || reduced) { el?.remove(); return; }
  let y = 1900; const counter = setInterval(() => { y += 4; if (y >= 1952){ y = 1952; clearInterval(counter); } $("#yearCounter").textContent = y; }, 40);
  setTimeout(() => el.classList.add("silk-down"), 1450);
  const finish = () => { el.classList.add("leave"); setTimeout(() => el.remove(), 950); };
  $("#skipOpening").onclick = finish;
  setTimeout(finish, 2900);
})();

/* ---------- floating menu (prompt 5 / pseudocode 7) ---------- */
(function menu(){
  let lastY = 0; const bar = $("#menu");
  addEventListener("scroll", () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $("#scrollProgress").style.width = (h > 0 ? y / h * 100 : 0) + "%";
    if (y > 500 && y - lastY > 8) bar.classList.add("hidden");
    else if (lastY - y > 4 || y < 160) bar.classList.remove("hidden");
    lastY = y;
  }, { passive:true });
  $("#menuToggle").onclick = () => $("#menuLinks").classList.toggle("open");
  $$("#menuLinks a").forEach(a => a.onclick = () => $("#menuLinks").classList.remove("open"));
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$("#menuLinks a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
  }), { rootMargin:"-42% 0px -50% 0px" });
  ["home","moods","look","muse","sarees","rack","reels","bridal","loom"].forEach(id => { const s = document.getElementById(id); if (s) obs.observe(s); });
})();

/* ---------- hero: eight hanging silks (prompt 6 / pseudocode 8) ---------- */
const SILKS = [
  { name:"Magenta Shot Silk", desc:"Shot silk, magenta on violet", price:29800, img:"optimized/hero-woman.jpg", c:["#a1126d","#6d1bb0","#3b0f6e"] },
  { name:"Violet Temple Silk", desc:"Temple border, deep violet", price:31200, img:"optimized/hero-woman.jpg", c:["#4c1d95","#7c3aed","#2e1065"] },
  { name:"Marigold Festive Silk", desc:"Festive gold, marigold warp", price:27500, img:"optimized/mood-woman.jpg", c:["#b45309","#d97706","#92400e"] },
  { name:"Teal Kanjivaram", desc:"Peacock teal, gold zari", price:28900, img:"optimized/look-teal.jpg", c:["#0f766e","#0d9488","#134e4a"] },
  { name:"Arakku Nischayam Silk", desc:"Bridal red, temple border", price:38700, img:"optimized/bride.jpg", c:["#8e1b2c","#b91c1c","#450a0a"] },
  { name:"Peacock Green Silk", desc:"Shot green, peacock motifs", price:26400, img:"optimized/look-teal.jpg", c:["#166534","#15803d","#052e16"] },
  { name:"Saffron Tissue Silk", desc:"Light tissue, saffron sheen", price:24800, img:"optimized/mood-woman.jpg", c:["#c2410c","#f59e0b","#7c2d12"] },
  { name:"Ivory Zari Silk", desc:"Ivory body, antique zari", price:33600, img:"optimized/hero-woman.jpg", c:["#a16207","#ca8a04","#713f12"] },
];
let heroIdx = 0, heroTouched = false;
(function hero(){
  const wrap = $("#heroSwatches");
  SILKS.forEach((s,i) => {
    const b = document.createElement("button");
    b.className = "swatch" + (i === 0 ? " active" : ""); b.type = "button";
    b.style.background = `linear-gradient(135deg,${s.c[0]},${s.c[1]})`;
    b.setAttribute("aria-label", s.name + ", " + inr(s.price));
    b.onclick = () => { heroTouched = true; setSilk(i); };
    wrap.appendChild(b);
  });
  function setSilk(i){
    heroIdx = i; const s = SILKS[i], hero = $("#home");
    const roll = $("#heroRoll"); roll.classList.remove("go"); void roll.offsetWidth; roll.classList.add("go");
    hero.style.setProperty("--s1", s.c[0]); hero.style.setProperty("--s2", s.c[1]); hero.style.setProperty("--s3", s.c[2]);
    { const bg=$("#heroSilkBg"); const filt=["hue-rotate(0deg)","hue-rotate(35deg) saturate(1.25)","hue-rotate(-35deg) sepia(.35) saturate(2.4)","hue-rotate(115deg)","hue-rotate(-50deg) saturate(1.35) brightness(.85)","hue-rotate(85deg)","hue-rotate(-28deg) sepia(.55) saturate(2.2)","sepia(.65) saturate(1.7)"]; if(bg) bg.style.filter=filt[i]||""; }
    setTimeout(() => { const hv = $("#heroImg"); const vids = ["assets/videos/reel-01-magenta.mp4","assets/videos/reel-01-magenta.mp4","assets/videos/reel-05-marigold.mp4","assets/videos/reel-03-teal.mp4","assets/videos/bride.mp4","assets/videos/reel-03-teal.mp4","assets/videos/reel-05-marigold.mp4","assets/videos/reel-04-violet.mp4"]; if (hv.tagName === "VIDEO") { hv.poster = s.img; hv.src = vids[i]; hv.play().catch(()=>{}); } else hv.src = s.img; }, 380);
    $("#heroName").textContent = $("#heroCaption").textContent = s.name;
    $("#heroDesc").textContent = s.desc; $("#heroPrice").textContent = inr(s.price);
    $$(".swatch", wrap).forEach((b,j) => b.classList.toggle("active", j === i));
  }
  $("#heroPrev").onclick = () => { heroTouched = true; setSilk((heroIdx - 1 + SILKS.length) % SILKS.length); };
  $("#heroNext").onclick = () => { heroTouched = true; setSilk((heroIdx + 1) % SILKS.length); };
  $("#heroAdd").onclick = () => addToBag(SILKS[heroIdx].name, SILKS[heroIdx].price, SILKS[heroIdx].desc);
  $("#heroWish").dataset.wish = ""; $("#heroWish").onclick = e => { toggleWish(SILKS[heroIdx].name); e.currentTarget.classList.toggle("on", wishlist.has(SILKS[heroIdx].name)); };
  // auto-show each silk once until touched (prompt 6)
  if (!reduced) setInterval(() => { if (!heroTouched && $("#opening") === null) setSilk((heroIdx + 1) % SILKS.length); }, 6000);
})();

/* ---------- ribbon (prompt 16) ---------- */
(function ribbon(){
  const items = ["<b>TRY THE LOOK</b> Eight Kanjivaram looks, styled head to toe","<b>ALL SAREES</b> Every drape in one endless row","<b>PURE ZARI</b> Silver-core zari woven into every temple border","<b>THE RACK</b> Browse the full rail of silks","<b>THE MUSE REELS</b> Five drapes, filmed the way they are lived in","<b>BRIDAL</b> Heirloom bridal silks for the day that matters","<b>THE LOOM</b> Handwoven in Kanchipuram, one saree at a time"];
  const html = items.map(t => `<span>◆ ${t}</span>`).join("");
  $("#ribbonTrack").innerHTML = html + html;
})();

/* ---------- six moods (prompt 7 / pseudocode 9) ---------- */
const MOODS = [
  { name:"Wedding Edit", line:"Deep red, muhurtham morning", img:"optimized/bride.jpg", c:["#b91c1c","#7f1d1d"], silk:"assets/silk/curtain-1.jpg", href:"#bridal" },
  { name:"Kanchipuram Icons", line:"Peacock teal, temple gold", img:"optimized/look-teal.jpg", c:["#0f766e","#115e59"], silk:"assets/silk/curtain-2.jpg", href:"#sarees" },
  { name:"Banarasi Heirlooms", line:"Violet brocade, heirloom zari", img:"optimized/hero-woman.jpg", c:["#7c3aed","#581c87"], silk:"assets/silk/curtain-3.jpg", href:"#sarees" },
  { name:"Festive Radiance", line:"Marigold, lamplight, laughter", img:"optimized/mood-woman.jpg", c:["#d97706","#b45309"], silk:"assets/silk/curtain-4.jpg", href:"#look", open:true },
  { name:"Zari Signatures", line:"Emerald, signed in gold", img:"optimized/look-teal.jpg", c:["#16a34a","#14532d"], silk:"assets/silk/curtain-5.jpg", href:"#rack" },
  { name:"Bridal Élan", line:"Crimson silk, bridal air", img:"optimized/bride.jpg", c:["#be123c","#881337"], silk:"assets/silk/curtain-6.jpg", href:"#bridal" },
];
(function moods(){
  const grid = $("#moodsGrid");
  const MOOD_VID = { "optimized/hero-woman.jpg":"assets/videos/reel-01-magenta.mp4", "optimized/mood-woman.jpg":"assets/videos/reel-05-marigold.mp4", "optimized/look-teal.jpg":"assets/videos/reel-03-teal.mp4", "optimized/bride.jpg":"assets/videos/bride.mp4" };
  function syncMoodVideos(){ $$(".mood").forEach(x => { const v = x.querySelector("video"); if (!v) return; if (x.classList.contains("open")) v.play().catch(()=>{}); else v.pause(); }); }
  const foldStrips = (start, silk) => Array.from({length:8},(_,k)=>`<i style="--i:${start+k};background-image:url('${silk}')"></i>`).join("");
  MOODS.forEach(m => {
    const d = document.createElement("div"); d.className = "mood" + (m.open ? " open" : "");
    d.innerHTML = `<div class="mood-arch" role="button" tabindex="0" aria-label="${m.name} curtain">
        <div class="mood-behind"><video muted loop playsinline preload="metadata" poster="${m.img}" src="${MOOD_VID[m.img]||''}" aria-label="Woman wearing ${m.line}"></video><div class="mood-caption">${m.line}</div></div>
        <div class="mood-curtain" style="--c1:${m.c[0]};--c2:${m.c[1]}"><div class="curtain-half left">${foldStrips(0,m.silk)}</div><div class="curtain-half right">${foldStrips(8,m.silk)}</div></div>
      </div><a class="step-inside" href="${m.href}">Step inside →</a><p class="mood-label">${m.name}</p>`;
    const arch = d.querySelector(".mood-arch");
    const toggle = () => { $$(".mood").forEach(x => x !== d && x.classList.remove("open")); d.classList.toggle("open"); syncMoodVideos(); };
    arch.onclick = e => { if (!e.target.closest(".step-inside")) toggle(); };
    arch.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } };
    d.querySelector(".step-inside").onclick = e => e.stopPropagation();
    grid.appendChild(d);
  });
  syncMoodVideos();
  // left alone, open one after another (desktop)
  if (!reduced) { let k = 3; setInterval(() => { if (matchMedia("(max-width:1020px)").matches) return; k = (k + 1) % MOODS.length; $$(".mood").forEach((x,i) => x.classList.toggle("open", i === k)); syncMoodVideos(); }, 7000); }
})();

/* ---------- try the look (prompt 8 / pseudocode 10-11) ---------- */
const LOOKS = [
  { name:"Magenta Shot Silk look", meta:"Kanjivaram · Temple zari border", img:"optimized/hero-woman.jpg", pieces:[["Saree",29800,"50% 72%"],["Blouse",6400,"50% 34%"],["Choker",9800,"50% 21%"],["Earrings",5200,"38% 19%"],["Bangles",4300,"63% 56%"],["Belt",3800,"50% 59%"]] },
  { name:"Marigold Festive look", meta:"Kanjivaram · Festive gold border", img:"optimized/mood-woman.jpg", pieces:[["Saree",27500,"50% 70%"],["Blouse",5900,"50% 33%"],["Choker",8700,"50% 20%"],["Earrings",4900,"37% 18%"],["Bangles",3900,"62% 55%"],["Belt",3400,"50% 58%"]] },
  { name:"Peacock Teal look", meta:"Kanjivaram · Peacock motifs", img:"optimized/look-teal.jpg", pieces:[["Saree",28900,"50% 72%"],["Blouse",6200,"50% 34%"],["Choker",9100,"50% 21%"],["Earrings",5100,"38% 19%"],["Bangles",4100,"63% 57%"],["Belt",3600,"50% 59%"]] },
  { name:"Arakku Bridal look", meta:"Bridal Kanjivaram · Temple border", img:"optimized/bride.jpg", pieces:[["Saree",38700,"50% 72%"],["Blouse",7800,"50% 34%"],["Choker",12400,"50% 21%"],["Earrings",6800,"38% 19%"],["Bangles",5600,"63% 56%"],["Belt",4500,"50% 59%"]] },
];
let lookIdx = 0;
(function look(){
  const dots = $("#lookDots");
  LOOKS.forEach((_,i) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label","Look "+(i+1)); b.onclick = () => setLook(i); dots.appendChild(b); });
  function setLook(i){
    lookIdx = (i + LOOKS.length) % LOOKS.length; const L = LOOKS[lookIdx];
    const photo = $(".look-photo"); photo.classList.remove("zoom"); photo.style.transformOrigin = "50% 50%";
    $("#lookImg").src = L.img; $("#lookName").textContent = L.name; $("#lookMeta").textContent = L.meta;
    const ul = $("#lookPieces"); ul.innerHTML = "";
    const PIMG = { "Saree":"assets/repo-crops/piece-saree.jpg", "Blouse":"assets/repo-crops/piece-blouse.jpg", "Choker":"assets/repo-crops/piece-choker.jpg", "Earrings":"assets/repo-crops/piece-jhumka.jpg", "Bangles":"assets/repo-crops/piece-bangles.jpg", "Belt":"assets/repo-crops/piece-belt.jpg" };
    L.pieces.forEach(([name, price, focal]) => {
      const li = document.createElement("li"); li.tabIndex = 0;
      li.innerHTML = `<img src="${PIMG[name]||''}" alt="${name}" loading="lazy"><span class="piece-meta"><span>${name}</span><b>${inr(price)}</b></span><span class="piece-plus" aria-hidden="true">+</span>`;
      const zoom = on => { photo.classList.toggle("zoom", on); photo.style.transformOrigin = focal; li.classList.toggle("active", on); };
      li.onmouseenter = () => zoom(true); li.onmouseleave = () => zoom(false);
      li.onfocus = () => zoom(true); li.onblur = () => zoom(false);
      li.onclick = () => addToBag(`${L.name.split(" look")[0]} ${name}`, price, L.meta);
      ul.appendChild(li);
    });
    { const tot = L.pieces.reduce((a,p2) => a + p2[1], 0); $("#lookTotal").textContent = inr(Math.round(tot * 0.9)); $("#lookStrike").textContent = inr(tot); }
    $$("button", dots).forEach((b,j) => b.classList.toggle("active", j === lookIdx));
    $$("#lookLineup button").forEach((b,j) => b.classList.toggle("active", j === lookIdx));
  }
  $("#lookPrev").onclick = () => setLook(lookIdx - 1);
  $("#lookNext").onclick = () => setLook(lookIdx + 1);
  LOOKS.forEach((L,i) => {
    const b = document.createElement("button"); b.type = "button";
    b.setAttribute("aria-label", "Bring " + L.name + " forward");
    b.innerHTML = `<img src="${L.img}" alt="${L.name}" loading="lazy">`;
    b.onclick = () => setLook(i);
    $("#lookLineup").appendChild(b);
  });
  $("#lookAddAll").onclick = () => {
    const L = LOOKS[lookIdx], total = Math.round(L.pieces.reduce((s,p) => s + p[1], 0) * 0.9);
    addToBag(L.name + " (full look −10%)", total, L.pieces.map(p => p[0]).join(" · "));
  };
  setLook(0);
})();

/* ---------- endless saree / muse (prompt 9 / pseudocode 12) ---------- */
const MUSE = [
  ["Wine Georgette Flight","assets/repo-crops/muse-2.jpg",34800],["Gold Temple Muse","assets/repo-crops/muse-1.jpg",31200],
  ["Scarlet Drape Muse","assets/repo-crops/muse-3.jpg",32900],["Peacock teal weave","optimized/look-teal.jpg",28900],
  ["Hanging temple silks","optimized/silk-hanging.jpg",31200],["Pink zari pallu","optimized/hero-woman.jpg",30100],
  ["Garden gold saree","optimized/mood-woman.jpg",28400],["Bridal marigold arch","optimized/bride.jpg",38700],
  ["Teal border close-up","optimized/look-teal.jpg",29300],["Violet temple border","optimized/silk-hanging.jpg",30600],
];
(function muse(){
  const track = $("#museTrack");
  MUSE.forEach(([name, img, price]) => {
    const f = document.createElement("figure"); f.className = "muse-card"; f.dataset.name = name; f.dataset.price = price;
    f.innerHTML = `<img src="${img}" alt="${name}" loading="lazy"><figcaption>${name}<br><small>${inr(price)}</small></figcaption>`;
    f.onclick = () => addToBag(name, price, "From the endless saree");
    track.appendChild(f);
  });
  function markCenter(){
    const mid = track.scrollLeft + track.clientWidth / 2; let best = null, bd = 1e9;
    $$(".muse-card", track).forEach(c => { const d = Math.abs(c.offsetLeft + c.clientWidth/2 - mid); if (d < bd){ bd = d; best = c; } });
    $$(".muse-card", track).forEach(c => c.classList.toggle("center", c === best));
    $$(".muse-card", track).forEach(c => {
      const d = (c.offsetLeft + c.clientWidth/2) - mid;
      const k = Math.min(Math.abs(d) / 520, 1);
      c.style.transform = c.classList.contains("center") ? "" : `translateY(${k * 34}px) rotate(${(d / 46).toFixed(1)}deg) scale(${1 - k * 0.14})`;
    });
    if (best){ $("#museName").textContent = best.dataset.name; $("#musePrice").textContent = inr(+best.dataset.price); }
  }
  track.addEventListener("scroll", () => requestAnimationFrame(markCenter), { passive:true });
  let dragging = false, startX = 0, startL = 0;
  track.onpointerdown = e => { dragging = true; startX = e.clientX; startL = track.scrollLeft; track.setPointerCapture(e.pointerId); };
  track.onpointermove = e => { if (dragging) track.scrollLeft = startL - (e.clientX - startX); };
  track.onpointerup = track.onpointercancel = () => dragging = false;
  let visible = false;
  new IntersectionObserver(es => visible = es[0].isIntersecting).observe(track);
  if (!reduced) setInterval(() => { if (visible && !dragging){ track.scrollLeft += 2; if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) track.scrollLeft = 0; } }, 30);
  markCenter();
})();

/* ---------- forever saree (prompt 10 / pseudocode 13) ---------- */
const SAREES = [
  { name:"Sandhanam Organza", kind:"Tissue", colour:"Ivory", price:15900, img:"assets/repo-crops/forever-1.jpg", pos:"50% 40%" },
  { name:"Maalai Marigold Linen", kind:"Cotton", colour:"Orange", price:8900, img:"assets/repo-crops/forever-2.jpg", pos:"50% 35%" },
  { name:"Arakku Temple Silk", kind:"Kanjivaram", colour:"Red", price:28400, img:"assets/repo-crops/forever-3.jpg", pos:"50% 35%" },
  { name:"Marigold Festive", kind:"Kanjivaram", colour:"Gold", price:26900, img:"optimized/mood-woman.jpg", pos:"50% 30%" },
  { name:"Arakku Nischayam", kind:"Bridal", colour:"Red", price:38700, img:"optimized/bride.jpg", pos:"50% 25%" },
  { name:"Sindoor Bridal Silk", kind:"Bridal", colour:"Red", price:41200, img:"optimized/bride.jpg", pos:"42% 35%" },
  { name:"Peacock Teal Silk", kind:"Kanjivaram", colour:"Teal", price:28900, img:"optimized/look-teal.jpg", pos:"58% 30%" },
  { name:"Kaali Banarasi", kind:"Banarasi", colour:"Black", price:34200, img:"optimized/silk-hanging.jpg", pos:"50% 55%" },
  { name:"Saffron Tissue", kind:"Tissue", colour:"Orange", price:23600, img:"optimized/mood-woman.jpg", pos:"45% 40%" },
  { name:"Violet Banarasi Heirloom", kind:"Banarasi", colour:"Violet", price:35800, img:"optimized/hero-woman.jpg", pos:"55% 30%" },
  { name:"Marina Hand-block Cotton", kind:"Cotton", colour:"Blue", price:18600, img:"optimized/mood-woman.jpg", pos:"50% 55%" },
  { name:"Ivory Zari Signature", kind:"Kanjivaram", colour:"Gold", price:33600, img:"optimized/hero-woman.jpg", pos:"48% 45%" },
];
SAREES.push(...[
  ["Temple Magenta Silk","Kanjivaram","Magenta",31900,"optimized/hero-woman.jpg","40% 25%"],
  ["Emerald Banarasi Silk","Banarasi","Green",33900,"optimized/silk-hanging.jpg","50% 40%"],
  ["Golden Tissue Bridal","Tissue","Gold",36800,"optimized/bride.jpg","50% 30%"],
  ["Rose Kanjivaram Silk","Kanjivaram","Pink",29400,"optimized/silk-hanging.jpg","45% 55%"],
  ["Peacock Border Silk","Kanjivaram","Teal",30600,"optimized/silk-hanging.jpg","55% 45%"],
  ["Charcoal Katan Banarasi","Banarasi","Black",35900,"optimized/silk-hanging.jpg","50% 65%"],
  ["Ivory Tissue Silk","Tissue","Gold",32700,"optimized/silk-hanging.jpg","40% 70%"],
  ["Rust Handloom Cotton","Cotton","Orange",19800,"optimized/silk-hanging.jpg","60% 35%"],
  ["Indigo Hand-block Cotton","Cotton","Blue",20400,"optimized/silk-hanging.jpg","50% 25%"],
  ["Crimson Muhurtham Silk","Bridal","Red",39800,"optimized/bride.jpg","45% 35%"],
  ["Jade Pachai Silk","Kanjivaram","Green",31200,"optimized/look-teal.jpg","55% 35%"],
  ["Wine Banarasi Heirloom","Banarasi","Violet",37200,"optimized/hero-woman.jpg","52% 40%"],
].map(a => ({ name:a[0], kind:a[1], colour:a[2], price:a[3], img:a[4], pos:a[5] })));
const PRICE_BANDS = ["All prices","Under ₹25,000","₹25,000–₹35,000","Above ₹35,000"];
const filters = { kind:"All", colour:"All", price:"All prices", search:"", sort:"featured" };
function priceOk(s, band = filters.price){
  if (band === "Under ₹25,000") return s.price < 25000;
  if (band === "₹25,000–₹35,000") return s.price >= 25000 && s.price <= 35000;
  if (band === "Above ₹35,000") return s.price > 35000;
  return true;
}
function matches(s, f = filters){ return (f.kind === "All" || s.kind === f.kind) && (f.colour === "All" || s.colour === f.colour) && priceOk(s, f.price) && (!f.search || (s.name + " " + s.kind + " " + s.colour).toLowerCase().includes(f.search)); }
(function sarees(){
  const groups = [["kind","Kind"],["colour","Colour"],["price","Price"]];
  const host = $("#filters");
  groups.forEach(([key, label]) => {
    const g = document.createElement("div"); g.className = "filter-group"; g.dataset.group = key;
    g.innerHTML = `<span>${label}</span>`; host.appendChild(g);
  });
  function optionsFor(key){
    if (key === "price") return PRICE_BANDS;
    return ["All", ...new Set(SAREES.map(s => s[key]))];
  }
  function renderFilters(){
    groups.forEach(([key]) => {
      const g = $(`.filter-group[data-group="${key}"]`);
      $$(".chip", g).forEach(c => c.remove());
      optionsFor(key).forEach(opt => {
        const trial = { ...filters, [key]:opt };
        const count = SAREES.filter(s => matches(s, trial)).length;
        const b = document.createElement("button"); b.type = "button"; b.className = "chip" + (filters[key] === opt ? " active" : "");
        b.textContent = opt; b.disabled = count === 0 && filters[key] !== opt;
        if (b.disabled) b.title = "No saree matches that combination";
        b.onclick = () => { filters[key] = opt; renderFilters(); renderGrid(); markArc(); };
        g.appendChild(b);
      });
    });
  }
  function renderGrid(){
    let list = SAREES.filter(s => matches(s));
    if (filters.sort === "low") list = [...list].sort((a,b) => a.price - b.price);
    if (filters.sort === "high") list = [...list].sort((a,b) => b.price - a.price);
    if (filters.sort === "name") list = [...list].sort((a,b) => a.name.localeCompare(b.name));
    $("#sareeCount").textContent = list.length;
    $("#sareeEmpty").hidden = list.length > 0;
    const grid = $("#sareeGrid"); grid.innerHTML = "";
    list.forEach(s => {
      const card = document.createElement("article"); card.className = "saree-card colour-" + s.colour.toLowerCase();
      card.innerHTML = `<div class="img-wrap"><img src="${s.img}" alt="${s.name} saree" loading="lazy" style="object-position:${s.pos}"><span class="kind">${s.kind.toUpperCase()}</span></div>
        <div class="saree-body"><h3>${s.name}</h3>
        <div class="saree-meta"><span>${s.colour} · ${s.kind}</span><b>${inr(s.price)}</b></div>
        <div class="saree-actions"><button class="pill add" type="button">Add to bag +</button>
        <button class="wish-toggle ${wishlist.has(s.name) ? "on" : ""}" data-wish="${s.name}" type="button" aria-label="Wishlist ${s.name}">♡</button></div></div>`;
      card.querySelector(".img-wrap").onclick = () => openQuick(s);
      card.querySelector(".add").onclick = () => addToBag(s.name, s.price, `${s.kind} · ${s.colour}`);
      card.querySelector(".wish-toggle").onclick = e => { toggleWish(s.name); e.currentTarget.textContent = wishlist.has(s.name) ? "♥" : "♡"; };
      grid.appendChild(card);
    });
  }
  const gridEl = $("#sareeGrid");
  function markArc(){
    const mid = gridEl.scrollLeft + gridEl.clientWidth / 2; let best = null, bd = 1e9;
    $$(".saree-card", gridEl).forEach(c => { const d = Math.abs(c.offsetLeft + c.clientWidth/2 - mid); if (d < bd){ bd = d; best = c; } });
    $$(".saree-card", gridEl).forEach(c => c.classList.toggle("arc-center", c === best));
  }
  gridEl.addEventListener("scroll", () => requestAnimationFrame(markArc), { passive:true });
  $("#arcPrev").onclick = () => gridEl.scrollBy({ left:-560, behavior:"smooth" });
  $("#arcNext").onclick = () => gridEl.scrollBy({ left:560, behavior:"smooth" });
  $("#sareeSearch").addEventListener("input", e => { filters.search = e.target.value.trim().toLowerCase(); renderGrid(); markArc(); });
  $("#sareeSort").addEventListener("change", e => { filters.sort = e.target.value; renderGrid(); markArc(); });
  renderFilters(); renderGrid(); markArc();
})();

/* ---------- the rack (prompt 11 / pseudocode 14) ---------- */
const RACK = [
  { name:"Ponni Tissue Saree", type:"Sarees", price:24800, c:["#ea580c","#b45309"], img:"optimized/silk-hanging.jpg", desc:"Checked tissue body with a dense gold border. Front hangs folded on the hanger; the back shows the woven selvedge." },
  { name:"Magenta Shot Saree", type:"Sarees", price:29800, c:["#a1126d","#6d1bb0"], img:"optimized/hero-woman.jpg", desc:"Magenta shot with violet thread — the colour changes where the fold turns." },
  { name:"Pachai Pattu Saree", type:"Sarees", price:27400, c:["#0f766e","#14532d"], img:"optimized/look-teal.jpg", desc:"Peacock green silk with gold motifs and a temple border." },
  { name:"Marigold Festive Saree", type:"Sarees", price:26900, c:["#d97706","#92400e"], img:"optimized/mood-woman.jpg", desc:"Festive marigold silk, made for lamplight and laughter." },
  { name:"Arakku Bridal Saree", type:"Sarees", price:38700, c:["#8e1b2c","#450a0a"], img:"optimized/bride.jpg", desc:"Deep arakku red bridal silk with a wide temple zari border." },
  { name:"Zari Brocade Blouse", type:"Blouses", price:6400, c:["#7c3aed","#3b0764"], img:"optimized/hero-woman.jpg", desc:"Brocade blouse piece, woven motif ground, ready to stitch." },
  { name:"Teal Silk Blouse", type:"Blouses", price:5900, c:["#0d9488","#134e4a"], img:"optimized/look-teal.jpg", desc:"Plain teal silk blouse length with a narrow gold edge." },
  { name:"Mustard Silk Blouse", type:"Blouses", price:5600, c:["#f59e0b","#92400e"], img:"optimized/mood-woman.jpg", desc:"Warm mustard blouse silk with a soft sheen." },
  { name:"Temple Border Stole", type:"Stoles", price:8900, c:["#b91c1c","#7f1d1d"], img:"optimized/silk-hanging.jpg", desc:"A stole cut from the same loom run as our temple borders." },
  { name:"Violet Zari Stole", type:"Stoles", price:9400, c:["#9333ea","#581c87"], img:"optimized/silk-hanging.jpg", desc:"Violet stole with woven zari ends." },
  { name:"Banarasi Heirloom Saree", type:"Sarees", price:35800, c:["#6d28d9","#2e1065"], img:"optimized/hero-woman.jpg", desc:"Banarasi heirloom weave with a violet ground and gold jaal." },
  { name:"Ivory Tissue Saree", type:"Sarees", price:33600, c:["#ca8a04","#713f12"], img:"optimized/hero-woman.jpg", desc:"Ivory tissue body with antique zari border." },
];
let rackCurrent = null, rackSize = null, rackSide = "front";
(function rack(){
  const rail = $("#rail"), rf = $("#rackFilters");
  ["All","Sarees","Blouses","Stoles"].forEach((t,i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "chip" + (i === 0 ? " active" : ""); b.textContent = t;
    b.onclick = () => { $$(".chip", rf).forEach(c => c.classList.remove("active")); b.classList.add("active"); render(t); };
    rf.appendChild(b);
  });
  const RACK_CROPS = ["assets/repo-crops/rack-1.jpg","assets/repo-crops/rack-2.jpg","assets/repo-crops/rack-3.jpg","assets/repo-crops/rack-4.jpg","assets/repo-crops/rack-5.jpg","assets/repo-crops/rack-6.jpg","assets/repo-crops/rack-7.jpg","assets/repo-crops/rack-8.jpg"];
  function render(type = "All"){
    rail.innerHTML = "";
    RACK.filter(r => type === "All" || r.type === type).forEach((r, idx) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "rack-item";
      b.innerHTML = `<span class="hanger"></span><span class="garment" style="display:block;background:linear-gradient(115deg,${r.c[0]},${r.c[1]});animation-delay:${idx * -0.7}s"><img src="${RACK_CROPS[idx % RACK_CROPS.length]}" alt="${r.name} folded silk on a hanger" loading="lazy"><span class="gband"></span></span><span class="rack-name" style="display:block">${r.name}</span><span class="rack-price">${inr(r.price)}</span>`;
      b.onclick = () => openRack(r);
      rail.appendChild(b);
    });
  }
  rail.addEventListener("pointermove", e => {
    const rect = rail.getBoundingClientRect();
    $$(".rack-item", rail).forEach(it => {
      const r = it.getBoundingClientRect();
      it.classList.toggle("sway", Math.abs(e.clientX - (r.left + r.width/2)) < 130 && e.clientY > rect.top);
    });
  });
  rail.addEventListener("pointerleave", () => $$(".rack-item", rail).forEach(it => it.classList.remove("sway")));
  function openRack(r){
    rackCurrent = r; rackSide = "front"; rackSize = r.type === "Sarees" ? "Free size" : "M";
    $("#rackImg").src = r.img; $("#rackName").textContent = r.name;
    $("#rackMeta").textContent = `${r.type} · ARUVI demo silk`;
    $("#rackDesc").textContent = r.desc; $("#rackPrice").textContent = inr(r.price);
    $("#rackFrontBtn").classList.add("active"); $("#rackBackBtn").classList.remove("active");
    const sizes = r.type === "Sarees" ? ["Free size"] : ["XS","S","M","L","XL"];
    const host = $("#rackSizes"); host.innerHTML = "";
    sizes.forEach(sz => {
      const b = document.createElement("button"); b.type = "button"; b.className = "size-btn" + (sz === rackSize ? " active" : ""); b.textContent = sz;
      b.onclick = () => { rackSize = sz; $$(".size-btn", host).forEach(x => x.classList.toggle("active", x === b)); };
      host.appendChild(b);
    });
    $("#rackModal").hidden = false; clothOpen($("#rackModal .modal-card"));
  }
  function setSide(side){
    rackSide = side;
    $("#rackFrontBtn").classList.toggle("active", side === "front");
    $("#rackBackBtn").classList.toggle("active", side === "back");
    $("#rackImg").src = side === "front" ? rackCurrent.img : "optimized/silk-hanging.jpg";
    $("#rackDesc").textContent = side === "front" ? rackCurrent.desc : "Back view: the reverse of the weave, selvedge and border finish. Same silk, same price.";
  }
  $("#rackFrontBtn").onclick = () => setSide("front");
  $("#rackBackBtn").onclick = () => setSide("back");
  $("#rackClose").onclick = () => $("#rackModal").hidden = true;
  $("#rackModal").addEventListener("click", e => { if (e.target.id === "rackModal") $("#rackModal").hidden = true; });
  $("#rackAdd").onclick = () => { if (rackCurrent){ addToBag(rackCurrent.name, rackCurrent.price, `Size ${rackSize} · ${rackSide}`); $("#rackModal").hidden = true; } };
  render();
})();

/* ---------- silk in motion: generated films (prompt 12 / pseudocode 15) ---------- */
const REELS = [
  { tag:"REEL 01", dur:"0:16", title:"Magenta Shot", meta:"Studio · magenta on violet", img:"optimized/hero-woman.jpg", film:"assets/videos/reel-01-magenta.mp4", kind:"SHOT SILK" },
  { tag:"REEL 02", dur:"0:18", title:"Ponni Tissue", meta:"Lamp room, Kanchipuram", img:"optimized/silk-hanging.jpg", film:"assets/videos/reel-02-silk.mp4", kind:"TISSUE KANJIVARAM" },
  { tag:"REEL 03", dur:"0:15", title:"Pachai Pattu", meta:"The bride's chamber", img:"optimized/look-teal.jpg", film:"assets/videos/reel-03-teal.mp4", kind:"KANJIVARAM SILK" },
  { tag:"REEL 04", dur:"0:17", title:"Kaali Banarasi", meta:"Studio, Varanasi red", img:"optimized/hero-woman.jpg", film:"assets/videos/reel-04-violet.mp4", kind:"BANARASI KATAN" },
  { tag:"REEL 05", dur:"0:38", title:"Marina Morning", meta:"Mylapore to the sea", img:"optimized/mood-woman.jpg", film:"assets/videos/reel-05-marigold.mp4", kind:"HAND-BLOCK COTTON" },
];
let reelIdx = 2, reelPlaying = true, playerTimer = null, playerIdx = 0, playerOn = true, playerSoundOn = false;
(function reels(){
  const strip = $("#reelsStrip");
  REELS.forEach((r,i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "reel-card" + (i === reelIdx ? " center" : "");
    b.innerHTML = `<span class="reel-tag">● ${r.tag}</span><span class="reel-dur">${r.dur}</span>
      <video muted loop playsinline preload="metadata" poster="${r.img}" src="${r.film}" aria-label="${r.title} film"></video>
      <span class="play-badge"><i>▶</i></span>
      <span class="reel-overlay"><small>${r.kind}</small><h3>${r.title}</h3><p>${r.meta}</p></span>`;
    b.onclick = () => {
      if (i !== reelIdx){ goTo(i); } else openPlayer(i);
    };
    strip.appendChild(b);
  });
  function markCenter(){
    const mid = strip.scrollLeft + strip.clientWidth / 2; let best = reelIdx, bd = 1e9;
    $$(".reel-card", strip).forEach((c,i) => { const d = Math.abs(c.offsetLeft + c.clientWidth/2 - mid); if (d < bd){ bd = d; best = i; } });
    reelIdx = best;
    $$(".reel-card", strip).forEach((c,i) => c.classList.toggle("center", i === best));
    $$(".reel-card", strip).forEach((c,i) => { const v = c.querySelector("video"); if (!v) return; if (i === best && reelPlaying) v.play().catch(()=>{}); else v.pause(); });
  }
  function goTo(i){
    reelIdx = (i + REELS.length) % REELS.length;
    const card = $$(".reel-card", strip)[reelIdx];
    strip.scrollTo({ left: card.offsetLeft - (strip.clientWidth - card.clientWidth)/2, behavior: reduced ? "auto" : "smooth" });
    setTimeout(markCenter, reduced ? 0 : 450);
  }
  strip.addEventListener("scroll", () => requestAnimationFrame(markCenter), { passive:true });
  $("#reelPrev").onclick = () => goTo(reelIdx - 1);
  $("#reelNext").onclick = () => goTo(reelIdx + 1);
  $("#reelPause").onclick = e => {
    reelPlaying = !reelPlaying;
    e.currentTarget.textContent = reelPlaying ? "❚❚" : "▶";
    strip.classList.toggle("paused", !reelPlaying);
    $$(".reel-card", strip).forEach(c => c.classList.toggle("paused", !reelPlaying));
    $$(".reel-card video", strip).forEach(v => { if (reelPlaying) v.play().catch(()=>{}); else v.pause(); });
  };
  let stripVisible = false;
  new IntersectionObserver(es => stripVisible = es[0].isIntersecting).observe(strip);
  if (!reduced) setInterval(() => { if (reelPlaying && stripVisible && $("#player").hidden) goTo(reelIdx + 1); }, 4200);
  requestAnimationFrame(() => goTo(2));
})();
function openPlayer(i){
  playerIdx = i; const r = REELS[i], p = $("#player");
  { const pv = $("#playerImg"); pv.poster = r.img; pv.src = r.film; pv.muted = !playerSoundOn; pv.play().catch(()=>{}); }
  $("#playerTag").textContent = "● " + r.tag + " · " + r.kind;
  $("#playerTitle").textContent = r.title; $("#playerMeta").textContent = r.meta;
  p.hidden = false; document.body.style.overflow = "hidden"; clothOpen(p.querySelector(".player-frame"));
  playerOn = true; $("#playerPlay").textContent = "❚❚ Pause film";
  let pct = 0; clearInterval(playerTimer);
  playerTimer = setInterval(() => { if (!playerOn) return; pct = (pct + 1) % 101; $("#playerBarFill").style.width = pct + "%"; }, 120);
}
function closePlayer(){ const p = $("#player"); p.hidden = true; document.body.style.overflow = ""; clearInterval(playerTimer); const pv = $("#playerImg"); pv.pause(); pv.removeAttribute("src"); pv.load(); }
$("#playerPlay").onclick = e => {
  playerOn = !playerOn;
  const pv = $("#playerImg");
  if (playerOn) pv.play().catch(()=>{}); else pv.pause();
  e.currentTarget.textContent = playerOn ? "❚❚ Pause film" : "▶ Play film";
};
$("#playerSound").onclick = e => {
  playerSoundOn = !playerSoundOn;
  e.currentTarget.setAttribute("aria-pressed", playerSoundOn);
  e.currentTarget.textContent = playerSoundOn ? "🔊 Sound on" : "🔇 Sound off";
  $("#playerImg").muted = !playerSoundOn;
  toast(playerSoundOn ? "Sound on — generated tanpura-style music track" : "Sound off (muted)");
};
$("#playerClose").onclick = closePlayer;
$("#playerNext").onclick = () => openPlayer((playerIdx + 1) % REELS.length);
$("#playerPrev").onclick = () => openPlayer((playerIdx - 1 + REELS.length) % REELS.length);
$("#player").addEventListener("click", e => { if (e.target.id === "player") closePlayer(); });

/* ---------- bridal lamps (prompt 13 / pseudocode 16) ---------- */
const BRIDES = [
  { name:"Arakku Nischayam Silk", meta:"Kanjivaram · Temple border", price:38700 },
  { name:"Sindoor Bridal Silk", meta:"Kanjivaram · Deep red border", price:41200 },
  { name:"Pachai Pattu Bridal", meta:"Kanjivaram · Peacock green", price:36400 },
  { name:"Kaali Banarasi Bridal", meta:"Banarasi · Katan brocade", price:39800 },
  { name:"Ponni Tissue Bridal", meta:"Tissue Kanjivaram · Gold ground", price:35600 },
  { name:"Marigold Muhurtham Silk", meta:"Kanjivaram · Festive gold", price:37900 },
  { name:"Ivory Zari Bridal", meta:"Kanjivaram · Antique zari", price:42500 },
];
const litLamps = new Set([0]);
(function bridal(){
  const host = $("#lamps"), dots = $("#lampDots");
  BRIDES.forEach((b,i) => {
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "lamp" + (litLamps.has(i) ? " lit" : "");
    btn.setAttribute("aria-label", `Light lamp ${i+1} for ${b.name}`);
    btn.innerHTML = `<span class="flame" style="display:block"></span><span class="stand" style="display:block"></span><small>${i+1}</small>`;
    btn.onclick = () => {
      litLamps.add(i);
      btn.classList.add("lit");
      $("#brideName").textContent = b.name; $("#brideMeta").textContent = b.meta; $("#bridePrice").textContent = inr(b.price);
      renderLamps(); toast(`${b.name} steps out of the dark`);
    };
    host.appendChild(btn);
    const d = document.createElement("span"); d.textContent = "●"; d.style.opacity = litLamps.has(i) ? 1 : .25; dots.appendChild(d);
  });
  function renderLamps(){
    $("#lampCount").textContent = `${litLamps.size} of 7 lamps lit`;
    const glow = $("#bridalGlow"); if (glow) glow.style.opacity = 0.14 + (litLamps.size / 7) * 0.8;
    [...dots.children].forEach((d,i) => d.style.opacity = litLamps.has(i) ? 1 : .25);
  }
  renderLamps();
  const cur = () => BRIDES[[...litLamps].pop() ?? 0];
  $("#brideAdd").onclick = () => { const b = cur(); addToBag(b.name, b.price, b.meta); };
  $("#brideWish").onclick = e => { const b = cur(); toggleWish(b.name); e.currentTarget.textContent = wishlist.has(b.name) ? "♥" : "♡"; };
})();

/* ---------- the loom (prompt 14 / pseudocode 17) ---------- */
const LOOM_COLOURS = [
  { name:"Kumkum Red", c1:"#b91c1c", c2:"#7f1d1d", add:2200, filt:"hue-rotate(35deg) saturate(1.3)" },
  { name:"Magenta", c1:"#a1126d", c2:"#6d1bb0", add:2600, filt:"hue-rotate(0deg)" },
  { name:"Marigold", c1:"#f59e0b", c2:"#b45309", add:1800, filt:"hue-rotate(83deg) sepia(.35) saturate(2.1)" },
  { name:"Peacock Teal", c1:"#0d9488", c2:"#134e4a", add:2100, filt:"hue-rotate(-140deg) saturate(1.25)" },
  { name:"Emerald", c1:"#16a34a", c2:"#14532d", add:2000, filt:"hue-rotate(-172deg) saturate(1.25)" },
  { name:"Royal Violet", c1:"#7c3aed", c2:"#4c1d95", add:2400, filt:"hue-rotate(-50deg) saturate(1.25)" },
  { name:"Antique Gold", c1:"#ca8a04", c2:"#854d0e", add:3400, filt:"hue-rotate(92deg) sepia(.55) saturate(1.9) brightness(1.06)" },
  { name:"Ivory", c1:"#e7e5e4", c2:"#a8a29e", add:1900, filt:"hue-rotate(-18deg) sepia(.85) saturate(.55) brightness(1.35)" },
];
const LOOM_STEPS = [
  { key:"border", title:"1 · Choose the border silk", hint:"The edge that frames everything.", vars:["--border1","--border2"] },
  { key:"body", title:"2 · Choose the body silk", hint:"The wide field of the saree.", vars:["--body1","--body2"] },
  { key:"pallu", title:"3 · Choose the pallu silk", hint:"The end that floats over the shoulder.", vars:["--pallu1","--pallu2"] },
];
let loomStep = 0; const loomChoice = [null, null, null];
(function loom(){
  const host = $("#loomSwatches"), woven = $("#woven");
  function renderSteps(){
    $("#loomSteps").innerHTML = LOOM_STEPS.map((s,i) => `<span class="${loomChoice[i] ? "done" : i === loomStep ? "current" : ""}"></span>`).join("");
  }
  function render(){
    renderSteps();
    if (loomStep > 2){
      $("#loomStepTitle").textContent = "Woven — ready off the loom";
      $("#loomStepHint").textContent = "The finished saree lifts off the loom. Change any silk to weave again.";
      host.innerHTML = "";
      // let user re-pick any part by tapping a step heading flow: rebuild swatches for body
      LOOM_STEPS.forEach((s,i) => {
        const b = document.createElement("button"); b.type = "button"; b.className = "pill pill-outline"; b.textContent = `Change ${s.key}`;
        b.onclick = () => { loomStep = i; render(); }; host.appendChild(b);
      });
      const [bdr, body, pallu] = loomChoice;
      const price = 21000 + bdr.add + body.add + pallu.add;
      $("#loomName").textContent = `${body.name} body · ${bdr.name} border · ${pallu.name} pallu`;
      $("#loomPrice").textContent = inr(price);
      $("#loomAdd").disabled = false;
      woven.animate([{transform:"translateY(0)"},{transform:"translateY(-16px)"},{transform:"translateY(0)"}], {duration:900, easing:"ease-out"});
      return;
    }
    const step = LOOM_STEPS[loomStep];
    $("#loomStepTitle").textContent = step.title; $("#loomStepHint").textContent = step.hint;
    $("#loomAdd").disabled = true;
    host.innerHTML = "";
    LOOM_COLOURS.forEach(col => {
      const b = document.createElement("button"); b.type = "button"; b.className = "loom-swatch";
      b.style.background = `linear-gradient(135deg,${col.c1},${col.c2})`;
      b.title = col.name; b.setAttribute("aria-label", col.name);
      b.onclick = () => choose(col);
      host.appendChild(b);
    });
  }
  function choose(col){
    const step = LOOM_STEPS[loomStep];
    loomChoice[loomStep] = col;
    woven.style.setProperty(step.vars[0], col.c1); woven.style.setProperty(step.vars[1], col.c2);
    { const bandEl = step.key==="border" ? $("#wovenBorder") : step.key==="body" ? $("#wovenBody") : $("#wovenPallu"); if (bandEl) bandEl.style.filter = col.filt || ""; }
    woven.classList.remove("weaving"); void woven.offsetWidth; woven.classList.add("weaving");
    if (loomChoice.every(Boolean) && loomStep === 2) loomStep = 3; else loomStep = Math.min(2, loomStep + 1);
    if (loomChoice.every(Boolean)) loomStep = 3;
    render();
    toast(`${step.key}: ${col.name} woven in`);
  }
  $("#loomReset").onclick = () => { loomChoice.fill(null); loomStep = 0; $("#loomName").textContent = "Not woven yet"; $("#loomPrice").textContent = "—"; $("#loomAdd").disabled = true; render(); };
  $("#loomAdd").onclick = () => {
    if (!loomChoice.every(Boolean)) return;
    const [bdr, body, pallu] = loomChoice;
    addToBag(`Custom woven saree — ${body.name}`, 21000 + bdr.add + body.add + pallu.add, `Border ${bdr.name} · Pallu ${pallu.name}`);
  };
  render();
})();

/* ---------- ecommerce: quick view + checkout ---------- */
let quickItem = null, quickQtyN = 1, quickOpt = { label:"Saree only", add:0 };
const QUICK_OPTS = [ { label:"Saree only", add:0 }, { label:"With blouse piece", add:1200 }, { label:"Blouse stitching", add:2700 } ];
function quickUnit(){ return quickItem ? quickItem.price + quickOpt.add : 0; }
function renderQuick(){
  $("#quickQty").textContent = quickQtyN;
  $("#quickPrice").textContent = inr(quickUnit() * quickQtyN) + (quickQtyN > 1 ? ` (${inr(quickUnit())} each)` : "");
}
function openQuick(s){
  quickItem = s; quickQtyN = 1; quickOpt = QUICK_OPTS[0];
  $("#quickImg").src = s.img; $("#quickKind").textContent = s.kind + " · " + s.colour;
  $("#quickName").textContent = s.name;
  $("#quickMeta").textContent = `${s.kind} weave · ${s.colour} · Handwoven demo silk`;
  $("#quickDesc").textContent = `${s.name} — a ${s.colour.toLowerCase()} ${s.kind.toLowerCase()} silk from our demo loom, with a woven zari-style border. Choose how you want it finished below.`;
  const host = $("#quickSizes"); host.innerHTML = "";
  QUICK_OPTS.forEach(o => {
    const b = document.createElement("button"); b.type = "button"; b.className = "size-btn" + (o === quickOpt ? " active" : "");
    b.textContent = o.label + (o.add ? ` +${inr(o.add)}` : "");
    b.onclick = () => { quickOpt = o; $$(".size-btn", host).forEach(x => x.classList.remove("active")); b.classList.add("active"); renderQuick(); };
    host.appendChild(b);
  });
  $("#quickWish").textContent = wishlist.has(s.name) ? "♥" : "♡";
  renderQuick();
  $("#quickModal").hidden = false; clothOpen($("#quickModal .modal-card"));
}
$("#quickClose").onclick = () => $("#quickModal").hidden = true;
$("#quickModal").addEventListener("click", e => { if (e.target.id === "quickModal") $("#quickModal").hidden = true; });
$("#quickPlus").onclick = () => { quickQtyN = Math.min(9, quickQtyN + 1); renderQuick(); };
$("#quickMinus").onclick = () => { quickQtyN = Math.max(1, quickQtyN - 1); renderQuick(); };
$("#quickWish").onclick = e => { if (!quickItem) return; toggleWish(quickItem.name); e.currentTarget.textContent = wishlist.has(quickItem.name) ? "♥" : "♡"; };
$("#quickAdd").onclick = () => { if (!quickItem) return; addToBag(quickItem.name, quickUnit(), `${quickItem.kind} · ${quickItem.colour} · ${quickOpt.label}`, quickQtyN); $("#quickModal").hidden = true; };

function bagTotal(){ return bag.reduce((a,i) => a + i.price * (i.qty || 1), 0); }
function openCheckout(){
  const tot = bagTotal(), ship = tot >= 999 || tot === 0 ? 0 : 79;
  $("#coItems").textContent = bag.reduce((a,i) => a + (i.qty || 1), 0) + " item(s)";
  $("#coShip").textContent = ship === 0 ? "Free" : inr(ship);
  $("#coTotal").textContent = inr(tot + ship);
  $("#checkoutForm").hidden = false; $("#orderSuccess").hidden = true;
  $("#checkoutModal").hidden = false; clothOpen($("#checkoutModal .modal-card"));
}
$("#checkoutClose").onclick = () => $("#checkoutModal").hidden = true;
$("#checkoutModal").addEventListener("click", e => { if (e.target.id === "checkoutModal") $("#checkoutModal").hidden = true; });
$("#checkoutForm").onsubmit = e => {
  e.preventDefault();
  const tot = bagTotal(), ship = tot >= 999 ? 0 : 79;
  $("#successName").textContent = ($("#coName").value.trim().split(" ")[0] || "friend");
  $("#orderId").textContent = "#ARUVI-" + String(Date.now()).slice(-6);
  $("#successMeta").textContent = `${bag.reduce((a,i)=>a+(i.qty||1),0)} item(s) · ${inr(tot + ship)} · ${$("#coPay").value} · ${$("#coAddr").value.trim()}`;
  $("#checkoutForm").hidden = true; $("#orderSuccess").hidden = false;
  bag.length = 0; renderBag();
};
$("#successClose").onclick = () => $("#checkoutModal").hidden = true;

/* ---------- footer + keys ---------- */
$("#newsForm").onsubmit = e => { e.preventDefault(); toast("Welcome to the Letter from the Loom (demo)"); e.target.reset(); };
addEventListener("keydown", e => {
  if (e.key === "Escape"){ closePlayer(); $("#rackModal").hidden = true; $("#bagDrawer").hidden = true; $("#quickModal").hidden = true; $("#checkoutModal").hidden = true; }
  if (!$("#player").hidden){ if (e.key === "ArrowRight") $("#playerNext").click(); if (e.key === "ArrowLeft") $("#playerPrev").click(); }
});
renderBag();

