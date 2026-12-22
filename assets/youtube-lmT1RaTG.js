const o="https://api.insaf-finance.com/feed?playlist=",r={pfi:{key:"pfi",name:"Parlons Finance Islamique",badge:"PFI",badgeClass:"pfi-badge",url:"https://www.youtube.com/@ParlonsFinanceIslamique",uploadsPlaylist:"UULFBMfv3gyYeWAPCeL5Ss17nQ"},insaf:{key:"insaf",name:"INSAF Finance",badge:"INSAF",badgeClass:"",url:"https://www.youtube.com/@InsafFinance",uploadsPlaylist:"UULFMSD2DA_PgNkWDFUYE6fGlA"}},f={pfi:[],insaf:[]};function i(t){return t?new Date(String(t).replace(" ","T")+(String(t).includes("T")?"":"Z")):new Date(0)}function d(t){if(!t)return"";try{return new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"short",year:"numeric"}).format(i(t))}catch{return""}}function n(t){const e=document.createElement("div");return e.textContent=t,e.innerHTML.replace(/"/g,"&quot;")}async function l(t){const e=await fetch(o+encodeURIComponent(t));if(!e.ok)throw new Error("RSS fetch failed");const a=await e.json(),c=(a.items||[]).filter(s=>!s.link.includes("/shorts/")).map(s=>({title:s.title,url:s.link,thumbnail:s.thumbnail,date:s.pubDate}));return{title:a.feed?a.feed.title:"",items:c}}async function u(t){let e=[];try{({items:e}=await l(t.uploadsPlaylist))}catch{}return e.length||({items:e}=await l(t.uploadsPlaylist.replace(/^UULF/,"UU"))),e.map(a=>({...a,channel:t}))}async function p(){return(await Promise.allSettled(Object.values(r).map(u))).flatMap(e=>e.status==="fulfilled"?e.value:[]).sort((e,a)=>i(a.date)-i(e.date))}function m(){return`
    <div class="skeleton-card">
      <div class="skeleton-thumb"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>`}function h(t,e=t.channel||r.pfi){const a=t.thumbnail?`<img src="${n(t.thumbnail)}" alt="${n(t.title)}" loading="lazy">`:"";return`
    <a class="video-card" href="${n(t.url)}" target="_blank" rel="noopener">
      <div class="video-thumb">
        ${a}
        <span class="video-play"></span>
      </div>
      <div class="video-body">
        <span class="video-badge ${e.badgeClass}">${e.badge}</span>
        <h4>${n(t.title)}</h4>
        <div class="video-meta"><span>${d(t.date)}</span></div>
      </div>
    </a>`}export{r as C,f as P,u as a,l as b,n as e,p as f,i as p,m as s,h as v};
