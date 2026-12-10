const d="https://api.insaf-finance.com/feed?playlist=",c={pfi:{key:"pfi",name:"Parlons Finance Islamique",badge:"PFI",badgeClass:"pfi-badge",url:"https://www.youtube.com/@ParlonsFinanceIslamique",uploadsPlaylist:"UULFBMfv3gyYeWAPCeL5Ss17nQ"},insaf:{key:"insaf",name:"INSAF Finance",badge:"INSAF",badgeClass:"",url:"https://www.youtube.com/@InsafFinance",uploadsPlaylist:"UULFMSD2DA_PgNkWDFUYE6fGlA"}},p={pfi:[],insaf:[]};function l(e){return e?new Date(String(e).replace(" ","T")+(String(e).includes("T")?"":"Z")):new Date(0)}function u(e){if(!e)return"";try{return new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"short",year:"numeric"}).format(l(e))}catch{return""}}function i(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML.replace(/"/g,"&quot;")}async function r(e,{keepShorts:t=!1}={}){const a=await fetch(d+encodeURIComponent(e));if(!a.ok)throw new Error("RSS fetch failed");const n=await a.json(),o=(n.items||[]).filter(s=>t||!s.link.includes("/shorts/")).map(s=>({title:s.title,url:s.link,thumbnail:s.thumbnail,date:s.pubDate}));return{title:n.feed?n.feed.title:"",items:o}}async function f(e){let t=[];try{({items:t}=await r(e.uploadsPlaylist))}catch{}return t.length||({items:t}=await r(e.uploadsPlaylist.replace(/^UULF/,"UU"))),t.map(a=>({...a,channel:e}))}async function m(){return(await Promise.allSettled(Object.values(c).map(async t=>{const{items:a}=await r(t.uploadsPlaylist.replace(/^UULF/,"UU"),{keepShorts:!0});return a.map(n=>({...n,channel:t}))}))).flatMap(t=>t.status==="fulfilled"?t.value:[]).sort((t,a)=>l(a.date)-l(t.date))}async function h(){return(await Promise.allSettled(Object.values(c).map(f))).flatMap(t=>t.status==="fulfilled"?t.value:[]).sort((t,a)=>l(a.date)-l(t.date))}function b(){return`
    <div class="skeleton-card">
      <div class="skeleton-thumb"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>`}function y(e,t=e.channel||c.pfi){const a=e.thumbnail?`<img src="${i(e.thumbnail)}" alt="${i(e.title)}" loading="lazy">`:"";return`
    <a class="video-card" href="${i(e.url)}" target="_blank" rel="noopener">
      <div class="video-thumb">
        ${a}
        <span class="video-play"></span>
      </div>
      <div class="video-body">
        <span class="video-badge ${t.badgeClass}">${t.badge}</span>
        <h4>${i(e.title)}</h4>
        <div class="video-meta"><span>${u(e.date)}</span></div>
      </div>
    </a>`}export{c as C,p as P,f as a,r as b,m as c,i as e,h as f,l as p,b as s,y as v};
