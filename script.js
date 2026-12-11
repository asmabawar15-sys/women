const grid = document.getElementById('womenGrid');
const filters = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
const categories = ['All', 'Palestine', 'Afghanistan', 'Resistance & Rights', 'Science', 'Leadership', 'Arts', 'Activism', 'Sports', 'Literature'];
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

// Look up a matching public portrait through Wikipedia's CORS-enabled API.
// Cache the promise so the same person is never searched repeatedly.
const portraitCache = new Map();
async function findPortrait(name) {
  if (portraitCache.has(name)) return portraitCache.get(name);
  const request = (async () => {
    const searchUrl = new URL('https://en.wikipedia.org/w/api.php');
    searchUrl.search = new URLSearchParams({
      action: 'query', list: 'search', srsearch: `"${name}"`, srlimit: '5', format: 'json', origin: '*'
    });
    const searchResponse = await fetch(searchUrl.toString());
    if (!searchResponse.ok) throw new Error('Portrait search failed');
    const searchData = await searchResponse.json();
    const matches = searchData.query?.search || [];
    if (!matches.length) throw new Error('No matching article');
    const exact = matches.find(item => item.title.toLocaleLowerCase() === name.toLocaleLowerCase());
    const candidates = exact ? [exact, ...matches.filter(item => item !== exact)] : matches;
    for (const candidate of candidates) {
      const imageUrl = new URL('https://en.wikipedia.org/w/api.php');
      imageUrl.search = new URLSearchParams({
        action: 'query', prop: 'pageimages|info', inprop: 'url', piprop: 'thumbnail', pithumbsize: '720',
        titles: candidate.title, format: 'json', origin: '*'
      });
      const imageResponse = await fetch(imageUrl.toString());
      if (!imageResponse.ok) continue;
      const imageData = await imageResponse.json();
      const page = Object.values(imageData.query?.pages || {})[0];
      const photo = page?.thumbnail?.source;
      if (photo) return { photo, page: page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(candidate.title.replaceAll(' ', '_'))}` };
    }
    throw new Error('No public portrait available');
  })();
  portraitCache.set(name, request);
  try { return await request; }
  catch (error) { portraitCache.delete(name); throw error; }
}

function attachPortrait(name, img, art) {
  findPortrait(name).then(result => {
    if (!img.isConnected) return;
    img.onload = () => {
      img.hidden = false;
      art?.classList.add('has-photo');
    };
    img.onerror = () => { img.hidden = true; art?.classList.remove('has-photo'); };
    img.src = result.photo;
    img.dataset.source = result.page;
  }).catch(() => {
    // If no suitable public portrait exists, retain the designed initials artwork.
  });
}

const portraitObserver = ('IntersectionObserver' in window)
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        portraitObserver.unobserve(entry.target);
        const img = entry.target.querySelector('.card-photo');
        if (img) attachPortrait(img.dataset.name, img, entry.target.querySelector('.card-art'));
      });
    }, { rootMargin: '240px' })
  : null;

function render() {
  const term = searchInput.value.trim().toLowerCase();
  visibleWomen = women.filter(w => {
    const categoryMatch = activeCategory === 'All' ||
      (activeCategory === 'Palestine' ? w.origin.includes('Palestine') :
       activeCategory === 'Afghanistan' ? w.origin.includes('Afghanistan') : w.category === activeCategory);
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
    card.innerHTML = `<div class="card-art" style="--tone:${tone};--tilt:${(originalIndex%5-2)*3}deg"><span class="card-index">${String(originalIndex+1).padStart(3,'0')}</span><span class="card-initials">${initials(woman.name)}</span><img class="card-photo" alt="Portrait of ${woman.name}" loading="lazy" hidden><span class="card-category">${woman.category}</span></div><div class="card-info"><h3>${woman.name}</h3><p>${woman.role} · ${woman.origin}</p><div class="card-bottom"><span>${woman.years}</span><span>READ STORY ↗</span></div></div>`;
    grid.appendChild(card);
    const photo = card.querySelector('.card-photo');
    photo.dataset.name = woman.name;
    if (portraitObserver) portraitObserver.observe(card);
    else attachPortrait(woman.name, photo, card.querySelector('.card-art'));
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
