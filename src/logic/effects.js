// footer wordmark reveal and touch-screen card lift
export default function initEffects() {

(function(){var m=document.getElementById('mega');if(!m)return;
if(!('IntersectionObserver' in window)){m.classList.add('shown');return}
var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){m.classList.add('shown');o.disconnect()}},{threshold:.25});o.observe(m)})();


if(matchMedia('(hover:none)').matches){
 var mgo=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('mg-focus',e.isIntersecting)})},{rootMargin:'-38% 0px -38% 0px'});
 document.querySelectorAll('.pillar,.ftile,.sp,.wc').forEach(function(el){mgo.observe(el)});
}

}
