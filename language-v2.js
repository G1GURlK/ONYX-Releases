// Language paths are explicit. Automatic detection happens only at legacy root entry URLs.
(() => {
 const key="onyx.site.language",supported=["en","uk","ru"],root="/ONYX-Releases/";
 const relative=location.pathname.startsWith(root)?location.pathname.slice(root.length):"";
 const explicit=relative.match(/^(en|uk|ru)(?:\/|$)/)?.[1];
 const page=relative.endsWith("terms.html")?"terms.html":relative.endsWith("privacy.html")?"privacy.html":"";
 const save=lang=>{try{localStorage.setItem(key,lang);}catch{}};
 document.querySelectorAll("[data-language]").forEach(a=>a.addEventListener("click",()=>save(a.dataset.language)));
 if(explicit){save(explicit);return;}
 let preference;try{preference=localStorage.getItem(key);}catch{}
 if(!supported.includes(preference)){const browser=(navigator.language||"en").toLowerCase().split("-")[0];preference=supported.includes(browser)?browser:"en";}
 const target=root+preference+"/"+page;
 if(location.pathname!==target)location.replace(target+location.search+location.hash);
})();