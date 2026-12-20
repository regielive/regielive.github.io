/* Menu du téléphone et bouton « Remonter en haut » (le site est toujours en clair) */
(function(){
document.addEventListener("click",e=>{document.querySelectorAll(".menu-m[open]").forEach(m=>{if(!m.contains(e.target))m.removeAttribute("open");});});
const h=document.createElement("button");h.type="button";h.className="haut";h.setAttribute("aria-label","Remonter en haut de la page");h.title="Remonter en haut";
h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';document.body.appendChild(h);
const maj=()=>h.classList.toggle("vu",scrollY>500);addEventListener("scroll",maj,{passive:true});maj();
h.addEventListener("click",()=>{scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});const c=document.getElementById("contenu");if(c){c.setAttribute("tabindex","-1");c.focus({preventScroll:true});}});})();
