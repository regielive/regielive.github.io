/* Menu du téléphone et bouton « Remonter en haut » : saut direct près du haut, puis un court glissement (le site est toujours en clair) */
(function(){
document.addEventListener("click",e=>{document.querySelectorAll(".menu-m[open]").forEach(m=>{if(!m.contains(e.target))m.removeAttribute("open");});});
const h=document.createElement("button");h.type="button";h.className="haut";h.setAttribute("aria-label","Remonter en haut de la page");h.title="Remonter en haut";
h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';document.body.appendChild(h);
const maj=()=>h.classList.toggle("vu",scrollY>500);addEventListener("scroll",maj,{passive:true});maj();
h.addEventListener("click",()=>{const lent=matchMedia("(prefers-reduced-motion: reduce)").matches,saut=innerHeight*0.6;if(lent){scrollTo(0,0);}else{if(scrollY>saut)scrollTo({top:saut,behavior:"instant"});requestAnimationFrame(()=>scrollTo({top:0,behavior:"smooth"}));}const c=document.getElementById("contenu");if(c){c.setAttribute("tabindex","-1");c.focus({preventScroll:true});}});})();
