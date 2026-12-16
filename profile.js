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
  $('profileInitials').textContent = woman.name.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
  if (woman.politicalTradition) {
    const tag=document.createElement('p'); tag.className='profile-tradition'; tag.textContent=`Political tradition: ${woman.politicalTradition}`;
    $('profileRole').after(tag);
  }
  const source=woman.source || `https://en.wikipedia.org/wiki/${encodeURIComponent(woman.name.replaceAll(' ','_'))}`;
  $('photoSource').href=source; $('photoSource').hidden=false;
  const title=woman.name.replaceAll(' ','_');
  const summary=`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
  fetch(summary,{headers:{'Accept':'application/json'}}).then(r=>{if(!r.ok)throw Error('summary');return r.json();}).then(data=>{
    const url=data.originalimage?.source || data.thumbnail?.source;
    if(!url) throw Error('no image');
    const img=$('profilePhoto');
    img.onload=()=>{img.hidden=false;$('portraitFrame').classList.add('has-photo');};
    img.onerror=()=>{img.hidden=true;}; img.src=url;
    if(data.content_urls?.desktop?.page) $('photoSource').href=data.content_urls.desktop.page;
  }).catch(()=>{
    // Fallback search for pages whose canonical title differs from the display name.
    const api=new URL('https://en.wikipedia.org/w/api.php');
    api.search=new URLSearchParams({action:'query',list:'search',srsearch:`${woman.name} ${woman.origin}`,srlimit:'5',format:'json',origin:'*'});
    fetch(api).then(r=>r.json()).then(async d=>{
      for(const hit of d.query?.search||[]){
        const q=new URL('https://en.wikipedia.org/w/api.php');
        q.search=new URLSearchParams({action:'query',prop:'pageimages|info',inprop:'url',piprop:'thumbnail',pithumbsize:'1000',titles:hit.title,format:'json',origin:'*'});
        const result=await fetch(q).then(r=>r.json()); const page=Object.values(result.query?.pages||{})[0];
        if(page?.thumbnail?.source){const img=$('profilePhoto');img.onload=()=>{img.hidden=false;$('portraitFrame').classList.add('has-photo');};img.src=page.thumbnail.source;$('photoSource').href=page.fullurl||source;return;}
      }
    }).catch(()=>{});
  });
}
