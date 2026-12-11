const params = new URLSearchParams(window.location.search);
const requestedName = params.get('name');
const woman = women.find(item => item.name === requestedName);
const $ = id => document.getElementById(id);

if (!woman) {
  $('profileName').textContent = 'Story not found';
  $('profileCategory').textContent = 'HERSTORY COLLECTION';
  $('profileMeta').textContent = 'We could not find that biography.';
  $('profileRole').textContent = '';
  $('profileBio').textContent = 'Please return to the collection and choose a story.';
  $('profileInitials').textContent = 'H';
} else {
  document.title = `${woman.name} — HerStory`;
  $('profileName').textContent = woman.name;
  $('profileCategory').textContent = `${woman.category} · HERSTORY PROFILE`;
  $('profileMeta').textContent = `${woman.origin}  |  ${woman.years}`;
  $('profileRole').textContent = woman.role;
  $('profileBio').textContent = woman.bio;
  $('profileInitials').textContent = woman.name.split(/\s+/).slice(0,2).map(part => part[0]).join('').toUpperCase();

  // Use the same reliable Wikipedia API lookup as the story cards.
  const search = new URL('https://en.wikipedia.org/w/api.php');
  search.search = new URLSearchParams({action:'query',list:'search',srsearch:`"${woman.name}"`,srlimit:'5',format:'json',origin:'*'});
  fetch(search.toString())
    .then(response => { if (!response.ok) throw new Error('Search failed'); return response.json(); })
    .then(async data => {
      const matches = data.query?.search || [];
      if (!matches.length) throw new Error('No article found');
      const exact = matches.find(item => item.title.toLowerCase() === woman.name.toLowerCase());
      const candidates = exact ? [exact, ...matches.filter(item => item !== exact)] : matches;
      for (const candidate of candidates) {
        const api = new URL('https://en.wikipedia.org/w/api.php');
        api.search = new URLSearchParams({action:'query',prop:'pageimages|info',inprop:'url',piprop:'thumbnail',pithumbsize:'1000',titles:candidate.title,format:'json',origin:'*'});
        const response = await fetch(api.toString());
        if (!response.ok) continue;
        const result = await response.json();
        const page = Object.values(result.query?.pages || {})[0];
        if (page?.thumbnail?.source) return {photo:page.thumbnail.source,page:page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(candidate.title.replaceAll(' ','_'))}`};
      }
      throw new Error('No portrait available');
    })
    .then(result => {
      const img = $('profilePhoto');
      img.onload = () => { img.hidden = false; $('portraitFrame').classList.add('has-photo'); };
      img.onerror = () => { img.hidden = true; };
      img.src = result.photo;
      $('photoSource').href = result.page;
      $('photoSource').hidden = false;
    })
    .catch(() => {
      // Keep the elegant initials fallback if a public portrait cannot be found.
    });
}
