// Effet d'inclinaison 3D sur les cartes (suit la souris)
document.querySelectorAll('.projet').forEach(function (carte) {
  carte.addEventListener('mousemove', function (e) {
    var r = carte.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    carte.style.transform = 'rotateY(' + (x * 18) + 'deg) rotateX(' + (-y * 18) + 'deg) translateZ(14px)';
  });
  carte.addEventListener('mouseleave', function () {
    carte.style.transform = '';
  });
});

// Apparition des blocs au défilement
var cibles = document.querySelectorAll('.revele');
if ('IntersectionObserver' in window) {
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  cibles.forEach(function (c) { obs.observe(c); });
} else {
  cibles.forEach(function (c) { c.classList.add('visible'); });
}
