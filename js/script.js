(function(){
  var toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.navigation');
  if(toggle&&nav){
    toggle.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open);
      toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
      });
    });
  }
  var y=document.getElementById('year');
  if(y){y.textContent=new Date().getFullYear();}
})();
