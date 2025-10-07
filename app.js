// ---------- Mock Database (real place names, mock lists) ----------
const db = {
    Singapore: {
      weather: { temp: 88, feels: 95, cond: "Humid • Partly Cloudy" },
      restaurants: [
        { name: "Maxwell Food Centre", price: "$", note: "Hainanese chicken rice, satay" },
        { name: "Lau Pa Sat",         price: "$$", note: "Satay street at night" },
        { name: "Din Tai Fung",       price: "$$", note: "Xiao long bao" },
      ],
      bars: [
        { name: "Clarke Quay",  price: "$$",  note: "Riverfront bar cluster" },
        { name: "Atlas",        price: "$$$", note: "Art-deco gin bar" },
      ],
      clubs: [
        { name: "Zouk",         price: "$$$", note: "Flagship mega-club" },
      ],
      monuments: [
        { name: "Merlion Park",                area: "Marina Bay",  note: "Iconic photo spot" },
        { name: "Buddha Tooth Relic Temple",   area: "Chinatown",   note: "Museum + temple" },
      ],
      attractions: [
        { name: "Gardens by the Bay", area: "Bay South",  note: "Supertrees & domes" },
        { name: "Sentosa",            area: "HarbourFront", note: "Beaches & cable car" },
      ],
      events: [
        { title: "Student Meetup @ Botanic Gardens", when: "Sat 3pm", where: "Tanglin Gate" },
        { title: "Night Market", when: "Fri 7pm", where: "Bugis" },
      ],
      reviews: [
        { user: "Aisha (NUS)", rating: 5, text: "MRT is super easy. Grab an EZ-Link card day one." },
        { user: "Leo (SMU)",   rating: 4, text: "Maxwell has the best chicken rice for the price." },
      ],
    },
  
    Lisbon: {
      weather: { temp: 74, feels: 76, cond: "Sunny • Breezy" },
      restaurants: [
        { name: "Time Out Market", price: "$$", note: "Many stalls, lively" },
        { name: "Zé da Mouraria",  price: "$",  note: "Classic codfish house" },
        { name: "Cervejaria Ramiro", price:"$$$", note:"Seafood institution" },
      ],
      bars: [
        { name: "Pink Street", price: "$$", note: "Bar strip, busy nights" },
        { name: "Foxtrot",     price: "$$", note: "Speakeasy vibe" },
      ],
      clubs: [
        { name: "Lux Frágil",  price: "$$$", note: "Riverside club" },
      ],
      monuments: [
        { name: "Belém Tower",          area: "Belém",  note: "Riverside fortress" },
        { name: "Castelo de São Jorge", area: "Alfama", note: "Hilltop views" },
      ],
      attractions: [
        { name: "Tram 28",        area: "Graça → Baixa", note: "Scenic line" },
        { name: "LX Factory",     area: "Alcântara",     note: "Shops & food" },
      ],
      events: [
        { title: "Fado Night",    when: "Thu 8pm", where: "Alfama" },
        { title: "Tech Meetup",   when: "Wed 6pm", where: "Saldanha" },
      ],
      reviews: [
        { user: "Maya (ISU)",    rating: 4, text: "Trams are cute but those hills are real." },
        { user: "João (ULisboa)",rating: 5, text: "Pastéis de Belém are worth the queue." },
      ],
    },
  
    "Athens, Greece": {
      weather: { temp: 82, feels: 86, cond: "Sunny" },
      restaurants: [
        { name: "Attic",          price:"$$", note:"Rooftop views" },
        { name: "A for Athens",   price:"$$", note:"Rooftop bar & bites" },
        { name: "360",            price:"$$", note:"Rooftop with Acropolis view" },
      ],
      bars: [
        { name: "Blast",   price:"$$", note:"Nightlife spot" },
        { name: "Lohan",   price:"$$$", note:"Club/bar venue" },
        { name: "Cosmos",  price:"$$", note:"Cocktails" },
      ],
      clubs: [
        { name: "Lohan Nightclub", price:"$$$", note:"Big room club" },
        { name: "Blast Club",      price:"$$",  note:"Late night" },
      ],
      monuments: [
        { name: "Acropolis",            area:"Makrygianni", note:"Ancient citadel" },
        { name: "Parthenon",            area:"Acropolis",   note:"Temple ruins" },
        { name: "Temple of Athena Nike",area:"Acropolis",   note:"Classical temple" },
      ],
      attractions: [
        { name: "Plaka",               area:"Old Town", note:"Cafés & steps" },
        { name: "Acropolis Museum",    area:"Dionysiou", note:"Artifacts" },
      ],
      events: [
        { title: "Student Photo Walk", when:"Sun 5pm", where:"Plaka" },
        { title: "Language Exchange",  when:"Wed 7pm", where:"Syntagma" },
      ],
      reviews: [
        { user:"Nikos (NTUA)", rating:5, text:"Sunsets from Filopappou Hill are incredible." },
        { user:"Sofia (Erasmus)", rating:4, text:"Get combo tickets for sites to save €€€." },
      ],
    },
  
    "Florence, Italy": {
      weather: { temp: 70, feels: 71, cond: "Partly Cloudy" },
      restaurants: [
        { name: "Gusta Pizza",       price:"$",  note:"Wood-fired pies" },
        { name: "Trattoria Za Za",   price:"$$", note:"Tuscan classics" },
      ],
      bars: [
        { name: "Old Stove",         price:"$",  note:"Pub vibes" },
        { name: "Lion's Fountain",   price:"$",  note:"Student favorite" },
        { name: "The Box",           price:"$$", note:"Cocktails" },
        { name: "Naomi",             price:"$$", note:"Lounge" },
        { name: "Michael Collins",   price:"$",  note:"Irish pub" },
      ],
      clubs: [
        { name: "Space",   price:"$$", note:"Multi-level club" },
        { name: "YAB",     price:"$$", note:"Late-night" },
        { name: "XO",      price:"$$", note:"DJs" },
        { name: "Babylon", price:"$$", note:"Club nights" },
      ],
      monuments: [
        { name:"Duomo (Santa Maria del Fiore)", area:"Centro", note:"Brunelleschi’s dome" },
        { name:"Ponte Vecchio",                  area:"Arno",   note:"Medieval bridge" },
      ],
      attractions: [
        { name:"Uffizi Gallery", area:"Piazzale degli Uffizi", note:"Renaissance art" },
        { name:"Piazzale Michelangelo", area:"Oltrarno", note:"City viewpoint" },
      ],
      events: [
        { title:"Aperitivo Night", when:"Thu 7pm", where:"Santa Croce" },
        { title:"Gallery Hop",     when:"Sat 4pm", where:"Centro Storico" },
      ],
      reviews: [
        { user:"Luca (UniFi)", rating:5, text:"Walk everywhere. Gelato after sunset on the Arno!" },
        { user:"Emma (Exchange)", rating:4, text:"Reserve museums early, lines get wild." },
      ],
    },
  };
  
  // ---------- Utilities ----------
  const $ = (sel) => document.querySelector(sel);
  
  // Mock weather for unknown cities (deterministic by text)
  function quickWeatherSeed(city){
    const t = city.split("").reduce((a,c)=>a+c.charCodeAt(0),0);
    const temp = 60 + (t % 35);
    const feels = temp + ((t % 5) - 2);
    const conds = ["Sunny","Partly Cloudy","Humid","Windy","Overcast"];
    return { temp, feels, cond: conds[t % conds.length] };
  }
  const toStars = (n)=>`<span class="stars">${"★".repeat(Math.max(0,Math.min(5,n||0)))}${"☆".repeat(5-(Math.max(0,Math.min(5,n||0))))}</span>`;
  
  // ---------- Views / Panels ----------
  const panels = {
    restaurants: $("#panel-restaurants"),
    bars:        $("#panel-bars"),
    clubs:       $("#panel-clubs"),
    monuments:   $("#panel-monuments"),
    attractions: $("#panel-attractions"),
    events:      $("#panel-events"),
    reviews:     $("#panel-reviews"),
  };
  
  function show(view){
    ["home","city","about","faq"].forEach(v => document.getElementById(`${v}View`).hidden = v!==view);
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.dataset.link===view));
  }
  
  // ---------- Rendering ----------
  function renderWeather(city){
    const rec = db[city];
    const wx = rec?.weather ?? quickWeatherSeed(city);
    $("#wCity").textContent  = city;
    $("#wTemp").textContent  = `${wx.temp}°F`;
    $("#wCond").textContent  = wx.cond;
    $("#wFeels").textContent = `${wx.feels}°F`;
  }
  
  function renderList(el, items, kind){
    if (!items || !items.length){
      el.innerHTML = `<div class="item"><p class="muted">No entries yet.</p></div>`;
      return;
    }
    const html = items.map(it=>{
      if (kind === "events"){
        return `<div class="item"><h3>${it.title}</h3><div class="meta"><span>${it.when}</span><span>${it.where}</span></div></div>`;
      }
      if (kind === "reviews"){
        return `<div class="item"><h3>${it.user}</h3>${toStars(it.rating||0)}<p>${it.text}</p></div>`;
      }
      // places
      return `<div class="item"><h3>${it.name}</h3><div class="meta"><span>${it.price||it.area||""}</span><span>${it.note||""}</span></div></div>`;
    }).join("");
    el.innerHTML = `<div class="list">${html}</div>`;
  }
  
  function renderCity(city){
    // City display header
    $("#cityTitle").textContent = `${city} — City Guide`;
    $("#citySubtitle").textContent = `Explore restaurants, bars, clubs, monuments, attractions, events, and reviews.`;
  
    // Load from DB or fallbacks
    const rec = db[city] || {};
    renderList(panels.restaurants, rec.restaurants||[], "restaurants");
    renderList(panels.bars,        rec.bars||[],        "bars");
    renderList(panels.clubs,       rec.clubs||[],       "clubs");
    renderList(panels.monuments,   rec.monuments||[],   "monuments");
    renderList(panels.attractions, rec.attractions||[], "attractions");
    renderList(panels.events,      rec.events||[],      "events");
    renderList(panels.reviews,     rec.reviews||[],     "reviews");
  }
  
  // ---------- Tabs ----------
  const tabBtns = [...document.querySelectorAll(".tab")];
  function switchTab(activeBtn){
    tabBtns.forEach(btn=>{
      const sel = btn===activeBtn;
      btn.setAttribute("aria-selected", sel);
      document.getElementById(btn.getAttribute("aria-controls")).hidden = !sel;
    });
  }
  tabBtns.forEach(btn=>btn.addEventListener("click", ()=>switchTab(btn)));
  
  // ---------- Search ----------
  function normalizeCity(raw){
    const n = raw.trim().replace(/\s+/g," ");
    // route some common inputs
    if (/^greece$/i.test(n)) return "Athens, Greece";
    if (/^athens$/i.test(n)) return "Athens, Greece";
    if (/^florence(,? italy)?$/i.test(n)) return "Florence, Italy";
    if (/^lisbon$/i.test(n)) return "Lisbon";
    if (/^singapore$/i.test(n)) return "Singapore";
    // Title Case city name (before comma)
    const [city, country] = n.split(",").map(s=>s?.trim());
    const tc = (s)=>s ? s.toLowerCase().replace(/(^|\\s)\\S/g, t=>t.toUpperCase()) : "";
    return [tc(city||n), tc(country||"")].filter(Boolean).join(", ");
  }
  
  function handleSearch(){
    const raw = $("#cityInput").value;
    if (!raw) return;
    const city = normalizeCity(raw);
    renderWeather(city);   // update mock weather on Home (keeps page consistent)
    renderCity(city);      // populate lists
    show("city");          // go to City view
    switchTab(document.getElementById("tab-restaurants"));
  }
  
  $("#goBtn").addEventListener("click", handleSearch);
  $("#cityInput").addEventListener("keydown", (e)=>{ if(e.key==="Enter") handleSearch(); });
  
  // ---------- Nav ----------
  document.querySelectorAll("nav a[data-link]").forEach(a=>{
    a.addEventListener("click", (e)=>{ e.preventDefault(); show(a.dataset.link); });
  });
  
  // ---------- Seed default Home weather ----------
  renderWeather("Singapore");
  show("home");
  