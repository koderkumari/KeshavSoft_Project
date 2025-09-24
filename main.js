
/* main.js — simple client-side validation */
(function(){
  'use strict';
  var form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', function(event){
    if(!form.checkValidity()){
      event.preventDefault();
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }
    event.preventDefault();
    // demo submit behavior - replace with real submission in production
    alert('Thank you! Your message has been received.');
    form.reset();
    form.classList.remove('was-validated');
  }, false);
})();
