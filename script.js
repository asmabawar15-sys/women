const grid = document.getElementById('womenGrid');
const filters = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
const dialog = document.getElementById('bioDialog');
const categories = ['All', 'Science', 'Leadership', 'Arts', 'Activism', 'Sports', 'Literature'];
const tones = ['#9b6d5d','#6f817b','#b78c75','#7b6b83','#8b7864','#71818a','#a87967','#6d7568'];
let activeCategory = 'All';
let visibleWomen = [...women];
let currentIndex = 0;

document.getElementById('year').textContent = new Date().getFullYear();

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
function render() {
  const term = searchInput.value.trim().toLowerCase();
  visibleWomen = women.filter(w => {
    const categoryMatch = activeCategory === 'All' || w.category === activeCategory;
    const textMatch = [w.name,w.category,w.origin,w.role,w.bio].join(' ').toLowerCase().includes(term);
    return categoryMatch && textMatch;
  });
  grid.innerHTML = '';
  visibleWomen.forEach((woman, index) => {
    const originalIndex = women.indexOf(woman);
    const card = document.createElement('article');
    card.className = 'woman-card';
    card.tabIndex = 0;
    card.setAttribute('role','button');
    card.setAttribute('aria-label', `Read biography of ${woman.name}`);
    const tone = tones[originalIndex % tones.length];
    card.innerHTML = `<div class="card-art" style="--tone:${tone};--tilt:${(originalIndex%5-2)*3}deg"><span class="card-index">${String(originalIndex+1).padStart(3,'0')}</span><span class="card-initials">${initials(woman.name)}</span><span class="card-category">${woman.category}</span></div><div class="card-info"><h3>${woman.name}</h3><p>${woman.role} · ${woman.origin}</p><div class="card-bottom"><span>${woman.years}</span><span>READ STORY ↗</span></div></div>`;
    card.addEventListener('click', () => openBio(woman));
    card.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBio(woman); }});
    grid.appendChild(card);
  });
  resultCount.textContent = `Showing ${visibleWomen.length} of ${women.length} stories`;
  emptyState.hidden = visibleWomen.length !== 0;
}
function openBio(woman) {
  currentIndex = visibleWomen.indexOf(woman);
  document.getElementById('dialogInitials').textContent = initials(woman.name);
  document.getElementById('dialogCategory').textContent = woman.category.toUpperCase() + ' · HERSTORY PROFILE';
  document.getElementById('dialogName').textContent = woman.name;
  document.getElementById('dialogMeta').textContent = `${woman.origin}  |  ${woman.years}`;
  document.getElementById('dialogRole').textContent = woman.role;
  document.getElementById('dialogBio').textContent = woman.bio;
  dialog.showModal();
}
document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
document.getElementById('dialogNext').addEventListener('click', () => {
  if (!visibleWomen.length) return;
  currentIndex = (currentIndex + 1) % visibleWomen.length;
  openBio(visibleWomen[currentIndex]);
});
dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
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
