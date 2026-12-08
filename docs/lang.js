(function(){
  var s=null;try{s=localStorage.getItem('yc-lang')}catch(e){}
  var l=s||((navigator.language||'en').toLowerCase().indexOf('ko')===0?'ko':'en');
  function set(v){document.documentElement.setAttribute('data-lang',v);document.documentElement.lang=v;try{localStorage.setItem('yc-lang',v)}catch(e){}}
  set(l);
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('lang');
    if(b)b.addEventListener('click',function(){set(document.documentElement.getAttribute('data-lang')==='en'?'ko':'en')});
  });
})();
