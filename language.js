// Static localized pages work without JavaScript. Remember explicit choice only.
(() => {
 const key="onyx.site.language",langs=["en","uk","ru"];
 const root=new URL("./",document.currentScript.src);
 const page=location.pathname.endsWith("/terms.html")?"terms.html":location.pathname.endsWith("/privacy.html")?"privacy.html":"";
 const current=document.documentElement.lang;
 document.querySelectorAll("[data-language]").forEach(a=>a.addEventListener("click",()=>{try{localStorage.setItem(key,a.dataset.language);}catch{}}));
 let preference=null;try{preference=localStorage.getItem(key);}catch{}
 // Only the English root URLs act as entry points; localized direct links stay intact.
 if(current!=="en")return;
 if(!langs.includes(preference)){const browser=(navigator.language||"en").toLowerCase().split("-")[0];preference=langs.includes(browser)?browser:"en";}
 if(preference!=="en")location.replace(new URL(preference+"/"+page,root).href+location.search+location.hash);
})();