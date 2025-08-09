
// Prosta obsługa aktywnego menu i scroll zachowania (można rozbudować)
document.addEventListener('DOMContentLoaded', ()=>{
  // highlight current nav link
  const links = document.querySelectorAll('.nav-right a');
  links.forEach(a=>{
    if(a.href === location.href || a.href.endsWith(location.pathname)) a.classList.add('active');
  });
});
