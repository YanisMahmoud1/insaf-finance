const d="https://api.rss2json.com/v1/api.json?rss_url=",o={pfi:{key:"pfi",name:"Parlons Finance Islamique",badge:"PFI",badgeClass:"pfi-badge",url:"https://www.youtube.com/@ParlonsFinanceIslamique",uploadsPlaylist:"UULFBMfv3gyYeWAPCeL5Ss17nQ"},insaf:{key:"insaf",name:"INSAF Finance",badge:"INSAF",badgeClass:"",url:"https://www.youtube.com/@InsafFinance",uploadsPlaylist:"UULFMSD2DA_PgNkWDFUYE6fGlA"}},p={pfi:[],insaf:[]};function l(t){return t?new Date(String(t).replace(" ","T")+(String(t).includes("T")?"":"Z")):new Date(0)}function u(t){if(!t)return"";try{return new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"short",year:"numeric"}).format(l(t))}catch{return""}}function n(t){const e=document.createElement("div");return e.textContent=t,e.innerHTML.replace(/"/g,"&quot;")}async function r(t){const e=`https://www.youtube.com/feeds/videos.xml?playlist_id=${t}`,a=await fetch(d+encodeURIComponent(e));if(a.status===422)return{title:"",items:[]};if(!a.ok)throw new Error("RSS fetch failed");const i=await a.json(),c=(i.items||[]).filter(s=>!s.link.includes("/shorts/")).map(s=>({title:s.title,url:s.link,thumbnail:s.thumbnail,date:s.pubDate}));return{title:i.feed?i.feed.title:"",items:c}}async function f(t){let{items:e}=await r(t.uploadsPlaylist);return e.length||({items:e}=await r(t.uploadsPlaylist.replace(/^UULF/,"UU"))),e.map(a=>({...a,channel:t}))}async function m(){return(await Promise.allSettled(Object.values(o).map(f))).flatMap(e=>e.status==="fulfilled"?e.value:[]).sort((e,a)=>l(a.date)-l(e.date))}function h(){return`
    <div class="skeleton-card">
      <div class="skeleton-thumb"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>`}function b(t,e=t.channel||o.pfi){const a=t.thumbnail?`<img src="${n(t.thumbnail)}" alt="${n(t.title)}" loading="lazy">`:"";return`
    <a class="video-card" href="${n(t.url)}" target="_blank" rel="noopener">
      <div class="video-thumb">
        ${a}
        <span class="video-play"></span>
      </div>
      <div class="video-body">
        <span class="video-badge ${e.badgeClass}">${e.badge}</span>
        <h4>${n(t.title)}</h4>
        <div class="video-meta"><span>${u(t.date)}</span></div>
      </div>
    </a>`}export{o as C,p as P,f as a,r as b,n as e,m as f,l as p,h as s,b as v};
