
(function(){
  document.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reduce){
    var io = new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });},{rootMargin:"0px 0px -8% 0px",threshold:.08});
    rv.forEach(function(el){io.observe(el);});
  } else { rv.forEach(function(el){el.classList.add("in");}); }

  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var tilts = Array.prototype.slice.call(document.querySelectorAll(".tilt"));
  var stage = document.querySelector(".scene-stage");
  var prog = document.querySelector(".progress");
  var stepsScene = document.querySelector(".steps-scene");
  var ticking = false;
  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
  function frame(){
    ticking = false;
    var vh = window.innerHeight;
    if (stage && !reduce){
      var r = stage.getBoundingClientRect();
      var p = clamp((vh - r.top)/(vh + r.height),0,1); // 0..1 through viewport
      var y = -14 + p*16; var x = 6 - p*8;
      stage.style.transform = "rotateY("+y.toFixed(2)+"deg) rotateX("+x.toFixed(2)+"deg)";
      var owner = stage.querySelector(".plate-owner"), next = stage.querySelector(".plate-next");
      if (owner) owner.style.transform = "translateZ(0) translateY(" + ((p-.5)*-26).toFixed(1) + "px)";
      if (next) next.style.transform = "translateZ(90px) translateY(" + ((p-.5)*26).toFixed(1) + "px)";
    }
    steps.forEach(function(s){
      var r = s.getBoundingClientRect();
      if (reduce){ s.classList.remove("pre"); return; }
      if (r.top > vh*0.82) s.classList.add("pre"); else s.classList.remove("pre");
    });
    if (prog && stepsScene){
      var rr = stepsScene.getBoundingClientRect();
      var pp = clamp((vh*0.6 - rr.top)/(rr.height),0,1);
      prog.style.setProperty("--p", pp.toFixed(3));
    }
    if (!reduce && window.innerWidth > 700){
      tilts.forEach(function(t){
        var r = t.getBoundingClientRect();
        // entering from bottom: tilt back slightly, flatten when in view
        var enter = clamp((vh - r.top)/(vh*0.55),0,1);
        var rx = (1-enter)*7;
        var sc = 0.965 + enter*0.035;
        t.style.transform = "rotateX("+rx.toFixed(2)+"deg) scale("+sc.toFixed(3)+")";
      });
    }
  }
  function onScroll(){ if(!ticking){ ticking = true; requestAnimationFrame(frame);} }
  window.addEventListener("scroll", onScroll, {passive:true});
  window.addEventListener("resize", onScroll);
  frame();
})();
