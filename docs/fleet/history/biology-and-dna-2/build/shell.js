/* ===== Biology and DNA 2: the opening screen =====
   Part 1: the DNA and RNA model from dna-rna-explorer.html, sealed in a shadow root.
   Part 2: the Human Genetics Course, opened in a full-screen frame filled from the data block #bd2CourseData.
   Biology and DNA's own code (the next script) calls BD2.home(true/false) when its home screen shows or hides. */
var BD2 = (function(){
'use strict';

var topBox    = document.getElementById('bd2Top');
var host      = document.getElementById('bd2Model');
var courseBtn = document.getElementById('bd2CourseBtn');
var courseBox = document.getElementById('bd2Course');
var frameBox  = document.getElementById('bd2CourseFrame');
var backBtn   = document.getElementById('bd2CourseBack');

var homeOn = false, inView = true, courseOpen = false;
/* the model may draw only on the opening screen, in sight, with the course closed and the tab showing */
function allowed(){ return homeOn && inView && !courseOpen && !document.hidden; }

/* ---------------- Part 1: the model ---------------- */
var sr = host.attachShadow({ mode:'open' });
sr.appendChild(document.getElementById('bd2ModelTpl').content.cloneNode(true));
var sect   = sr.getElementById('model');
var stage  = sr.getElementById('stage');
var canvas = sr.getElementById('c');
var model = null, threeAsked = false, lastW = -1;

/* narrow or wide layout, and on a narrow screen a 3D picture short enough
   that the top of the course button still shows under the model */
function layout(force){
  var w = host.clientWidth;
  if (!w) return;
  if (w !== lastW || force){
    lastW = w;
    var narrow = w <= 760;
    sect.classList.toggle('narrow', narrow);
    if (narrow && canvas.isConnected){
      var vh = document.documentElement.clientHeight;
      var cr = canvas.getBoundingClientRect();
      var under = courseBtn.getBoundingClientRect().top - cr.bottom;   /* base box + buttons + legend */
      var room = vh - (cr.top + window.scrollY) - under - 40;
      stage.style.setProperty('--ch', Math.round(Math.max(170, Math.min(vh * 0.58, room))) + 'px');
    } else {
      stage.style.removeProperty('--ch');
    }
  }
  if (model) model.resize();
}

function makeModel(){
var api = { sync:function(){}, resize:function(){} };
/*MODEL_CODE*/
/* ============================================================
   LOOP  — draws only while something moves:
   spinning, turning, zooming, sliding or transcribing
   ============================================================ */
var raf = 0, prev = 0;
function moving(){ return (autoSpin && !dragging) || transcribing; }
function frame(now){
  raf = 0;
  if (!allowed()) return;
  var dt = Math.min(0.05, (now - prev) / 1000); prev = now;
  if (dt < 0) dt = 0;
  if (autoSpin && !dragging) view.yaw += dt * 0.20;
  stepTranscription(dt);
  applyCamera();
  renderer.render(scene, camera);
  if (moving()) raf = requestAnimationFrame(frame);
}
/* ask for one drawing; it keeps going by itself only while something moves */
function kick(){
  if (raf || !allowed()) return;
  prev = performance.now();
  raf = requestAnimationFrame(frame);
}
api.sync = function(){
  if (allowed()) kick();
  else if (raf){ cancelAnimationFrame(raf); raf = 0; }
};
/* a new size clears the 3D picture, so it is drawn again at once (no blank flash);
   the same size as before is left alone */
var sizedW = 0, sizedH = 0;
api.resize = function(){
  var w = stage.clientWidth, h = canvas.clientHeight || Math.round(stage.clientHeight);
  if (!w || !h || (w === sizedW && h === sizedH)) return;
  sizedW = w; sizedH = h;
  var pr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
  pr = Math.max(1, Math.min(pr, Math.sqrt(1800000 / (w * h))));
  renderer.setPixelRatio(pr);
  resize();
  if (allowed()){ applyCamera(); renderer.render(scene, camera); }
};

window.addEventListener('resize', api.resize);
canvas.addEventListener('webglcontextlost', function(e){ e.preventDefault(); });
canvas.addEventListener('webglcontextrestored', function(){ kick(); });
setMode('dna');
api.resize();
kick();

} /* end WebGL guard */
return api;
}

function startModel(){
  if (model) return;
  model = makeModel();
  if (!canvas.isConnected){
    stage.style.height = 'auto';
    var note = stage.firstElementChild;
    if (note) note.textContent = window.THREE
      ? 'This browser would not start 3D drawing (WebGL), so the model cannot be shown. Close the browser fully and open it again, or turn on "Use graphics acceleration" in its settings. Everything else on the page still works.'
      : 'The 3D model could not load its drawing code from the internet. Check the connection and reload the page. Everything else on the page still works.';
  }
  layout(true);
  model.sync();
}
/* three.js r128 is asked for the first time the opening screen shows, never before */
function askThree(){
  if (threeAsked) return;
  threeAsked = true;
  if (window.THREE){ startModel(); return; }
  var s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload = startModel;
  s.onerror = startModel;   /* no connection: the model shows its own message, the lessons still open */
  document.head.appendChild(s);
}
function sync(){ if (model) model.sync(); }

/* size changes are handled on the next frame, outside the observer's own call */
var layoutAsked = 0;
function layoutSoon(){
  if (layoutAsked) return;
  layoutAsked = requestAnimationFrame(function(){ layoutAsked = 0; layout(false); });
}
if (window.ResizeObserver) new ResizeObserver(layoutSoon).observe(host);
else window.addEventListener('resize', layoutSoon);
if (window.IntersectionObserver){
  new IntersectionObserver(function(es){ inView = es[es.length - 1].isIntersecting; sync(); }).observe(host);
}
document.addEventListener('visibilitychange', sync);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ layout(true); });

function home(show){
  homeOn = !!show;
  topBox.hidden = !homeOn;
  if (homeOn){ askThree(); layout(false); }
  sync();
}

/* ---------------- Part 2: the Human Genetics Course ---------------- */
var courseFrame = null, held = null, nativeRaf = null;
var COURSE_CSS = '/*COURSE_CSS*/';
function isCourseState(s){ return !!(s && s.bd2course); }
var behind = [document.querySelector('header.top'), document.querySelector('.wrap')];

/* The browser keeps a hidden frame's animations running. While the course is closed, its
   animation calls are held here from the outside (the course's own code is not changed)
   and handed back the moment it opens again, so it carries on where it was. */
function pauseCourse(){
  var w = courseFrame && courseFrame.contentWindow;
  if (!w || held) return;
  held = [];
  if (!w.__bd2Hold){
    /* put in once per course window: holds calls while closed, passes them straight on while open */
    nativeRaf = w.requestAnimationFrame;
    w.__bd2Hold = function(f){ if (held){ held.push(f); return 0; } return nativeRaf.call(w, f); };
    w.requestAnimationFrame = w.__bd2Hold;
  }
}
function resumeCourse(){
  var w = courseFrame && courseFrame.contentWindow;
  if (!w || !held) return;
  var q = held; held = null;
  if (w.__bd2Hold) q.forEach(function(f){ nativeRaf.call(w, f); });
}

function showCourse(){
  if (courseOpen) return;
  courseOpen = true;
  if (!courseFrame){
    /* built on the first press only: the whole course, unchanged, from the data block in this file */
    courseFrame = document.createElement('iframe');
    courseFrame.title = 'Human Genetics Course';
    /* the course text is used as it is; only a small style block (the new palette) is added to its head */
    var courseHtml = JSON.parse(document.getElementById('bd2CourseData').textContent);
    var headEnd = courseHtml.indexOf('</head>');
    if (headEnd > 0) courseHtml = courseHtml.slice(0, headEnd) + '<style id="bd2CourseTheme">' + COURSE_CSS + '</style>' + courseHtml.slice(headEnd);
    courseFrame.srcdoc = courseHtml;
    /* if it finishes loading after it was closed again, it starts out paused */
    courseFrame.addEventListener('load', function(){ if (!courseOpen && !courseFrame.contentWindow.__bd2Hold){ held = null; pauseCourse(); } });
    frameBox.appendChild(courseFrame);
  }
  courseBox.hidden = false;
  behind.forEach(function(el){ if (el) el.inert = true; });
  resumeCourse();
  document.documentElement.classList.add('bd2-lock');
  sync();
  backBtn.focus();
}
function hideCourse(){
  if (!courseOpen) return;
  courseOpen = false;
  pauseCourse();
  courseBox.hidden = true;
  behind.forEach(function(el){ if (el) el.inert = false; });
  document.documentElement.classList.remove('bd2-lock');
  sync();
  courseBtn.focus({ preventScroll:true });
}

/* Opening the course adds one step to the Back history at the same web address,
   so Back (phone, browser or the bar's button) closes it and no lesson link changes. */
courseBtn.addEventListener('click', function(){
  if (!isCourseState(history.state)) history.pushState({ bd2course:true }, '');
  showCourse();
});
backBtn.addEventListener('click', function(){
  if (isCourseState(history.state)) history.back(); else hideCourse();
});
courseBox.addEventListener('keydown', function(e){ if (e.key === 'Escape') backBtn.click(); });
window.addEventListener('popstate', function(e){
  if (isCourseState(e.state)) showCourse(); else hideCourse();
});
window.addEventListener('hashchange', function(){
  if (!isCourseState(history.state)) hideCourse();
});
/* a reload while the course was open starts on the opening screen */
if (isCourseState(history.state)) history.replaceState(null, '');

/* Back (and Forward) return to where you were on that page; a fresh link starts at the top. */
var placeOf = {}, cameBack = false;
function pageKey(){ var h = location.hash; return (!h || h === '#home') ? 'home' : h; }
window.addEventListener('scroll', function(){ if (!courseOpen) placeOf[pageKey()] = window.scrollY; }, { passive:true });
window.addEventListener('popstate', function(){ cameBack = true; setTimeout(function(){ cameBack = false; }, 120); });
function backY(){
  if (!cameBack) return 0;
  cameBack = false;
  return placeOf[pageKey()] || 0;
}

return { home:home, backY:backY };
})();
