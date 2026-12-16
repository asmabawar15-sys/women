const grid = document.getElementById('womenGrid');
const filters = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
const categories = ['All', 'Palestine', 'Afghanistan', 'Left & Socialist History', 'Resistance & Rights', 'Science', 'Leadership', 'Arts', 'Activism', 'Sports', 'Literature'];
const tones = ['#9b6d5d','#6f817b','#b78c75','#7b6b83','#8b7864','#71818a','#a87967','#6d7568'];
let activeCategory = 'All';
let visibleWomen = [...women];

if (document.getElementById('year')) document.getElementById('year').textContent = new Date().getFullYear();

categories.forEach(category => {
  const button = document.createElement('button');
  button.className = 'filter-btn' + (category === 'All' ? ' active' : '');
  button.textContent = category;
  button.type = 'button';
  button.addEventListener('click', () => {
    activeCategory = category;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === button));
    render();
  });
  filters.appendChild(button);
});

function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0,2).map(part => part[0]).join('').toUpperCase();
}

// Reliable, on-card portrait lookup. Images are loaded as the cards appear, before a visitor clicks.
const portraitCache = new Map();
async function findPortrait(name, origin='') {
  const key = `${name}|${origin}`;
  if (portraitCache.has(key)) return portraitCache.get(key);
  const task = (async () => {
    const title = name.replaceAll(' ', '_');
    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    try {
      const response = await fetch(summaryUrl, {headers:{'Accept':'application/json'}});
      if (response.ok) {
        const summary = await response.json();
        const photo = summary.originalimage?.source || summary.thumbnail?.source;
        if (photo) return {photo, page:summary.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`};
      }
    } catch (e) { /* try the MediaWiki API fallback */ }
    const api = new URL('https://en.wikipedia.org/w/api.php');
    api.search = new URLSearchParams({action:'query',list:'search',srsearch:`${name} ${origin}`,srlimit:'5',format:'json',origin:'*'});
    const res = await fetch(api.toString());
    if (!res.ok) throw new Error('Wikipedia search unavailable');
    const results = (await res.json()).query?.search || [];
    const ranked = [...results].sort((a,b) => {
      const aa = a.title.toLowerCase()===name.toLowerCase()?0:1;
      const bb = b.title.toLowerCase()===name.toLowerCase()?0:1;
      return aa-bb;
    });
    for (const item of ranked) {
      const imageApi = new URL('https://en.wikipedia.org/w/api.php');
      imageApi.search = new URLSearchParams({action:'query',prop:'pageimages|info',inprop:'url',redirects:'1',piprop:'thumbnail',pithumbsize:'720',titles:item.title,format:'json',origin:'*'});
      const ir = await fetch(imageApi.toString());
      if (!ir.ok) continue;
      const page = Object.values((await ir.json()).query?.pages || {})[0];
      if (page?.thumbnail?.source) return {photo:page.thumbnail.source,page:page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replaceAll(' ','_'))}`};
    }
    throw new Error('No public portrait found');
  })();
  portraitCache.set(key,task);
  try { return await task; } catch(e) { portraitCache.delete(key); throw e; }
}
function attachPortrait(woman, img, art) {
  findPortrait(woman.name, woman.origin).then(result => {
    if (!img.isConnected) return;
    img.onload = () => { art.classList.add('has-photo'); img.classList.add('loaded'); };
    img.onerror = () => { img.removeAttribute('src'); img.classList.remove('loaded'); };
    img.src = result.photo;
    img.dataset.source = result.page;
  }).catch(() => { /* initials remain as a graceful fallback */ });
}
const portraitObserver = ('IntersectionObserver' in window)
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        portraitObserver.unobserve(entry.target);
        const img = entry.target.querySelector('.card-photo');
        if (img) attachPortrait({name:img.dataset.name,origin:img.dataset.origin},img,entry.target.querySelector('.card-art'));
      });
    }, {rootMargin:'500px 0px'})
  : null;

function render() {
  const term = searchInput.value.trim().toLowerCase();
  visibleWomen = women.filter(w => {
    const categoryMatch = activeCategory === 'All' ||
      (activeCategory === 'Palestine' ? w.origin.includes('Palestine') :
       activeCategory === 'Afghanistan' ? w.origin.includes('Afghanistan') : activeCategory === 'Left & Socialist History' ? (w.category === activeCategory || Boolean(w.politicalTradition)) : w.category === activeCategory);
    const textMatch = [w.name,w.category,w.origin,w.role,w.bio].join(' ').toLowerCase().includes(term);
    return categoryMatch && textMatch;
  });
  grid.innerHTML = '';
  visibleWomen.forEach((woman, index) => {
    const originalIndex = women.indexOf(woman);
    const card = document.createElement('a');
    card.className = 'woman-card';
    card.href = `profile.html?name=${encodeURIComponent(woman.name)}`;
    card.setAttribute('aria-label', `Read biography of ${woman.name}`);
    const tone = tones[originalIndex % tones.length];
    card.innerHTML = `<div class="card-art" style="--tone:${tone};--tilt:${(originalIndex%5-2)*3}deg"><span class="card-index">${String(originalIndex+1).padStart(3,'0')}</span><span class="card-initials">${initials(woman.name)}</span><img class="card-photo" alt="Portrait of ${woman.name}" loading="lazy"><span class="card-category">${woman.category}</span></div><div class="card-info"><h3>${woman.name}</h3><p>${woman.role} · ${woman.origin}</p><div class="card-bottom"><span>${woman.years}</span><span>READ STORY ↗</span></div></div>`;
    grid.appendChild(card);
    const photo = card.querySelector('.card-photo');
    photo.dataset.name = woman.name;
    photo.dataset.origin = woman.origin;
    if (portraitObserver) portraitObserver.observe(card);
    else attachPortrait(woman, photo, card.querySelector('.card-art'));
  });
  resultCount.textContent = `Showing ${visibleWomen.length} of ${women.length} stories`;
  emptyState.hidden = visibleWomen.length !== 0;
}

searchInput.addEventListener('input', render);
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));
render();
