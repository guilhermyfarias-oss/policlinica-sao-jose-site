export function fx(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return ()=>{};
  const root=document.documentElement; root.classList.add("fx");
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll("[data-r]").forEach(el=>{el.style.setProperty("--dl",(([...el.parentElement.children].indexOf(el))%6)*90+"ms");io.observe(el)});
  let t=0;const run=()=>{t=0;const h=root.scrollHeight-innerHeight;root.style.setProperty("--p",h>0?scrollY/h:0);root.classList.toggle("scrolled",scrollY>30);
    document.querySelectorAll("[data-par]").forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translate3d(0,${(r.top+r.height/2-innerHeight/2)*-0.08}px,0) scale(1.14)`})};
  const on=()=>{t=t||requestAnimationFrame(run)};addEventListener("scroll",on,{passive:true});run();
  return ()=>{removeEventListener("scroll",on);io.disconnect();root.classList.remove("fx")};
}
