// Bouton retour en haut compatible Locomotive Scroll
document.addEventListener('DOMContentLoaded', function() {
  const backToTop = document.getElementById('backToTop');
  let locoScroll = window.scroll;
  if (window.LocomotiveScroll) {
    // Récupère l'instance LocomotiveScroll
    locoScroll = window.locomotiveScrollInstance || null;
    if (!locoScroll) {
      // Essaie de la trouver dans les scripts globaux
      for (const key in window) {
        if (window[key] && window[key].constructor && window[key].constructor.name === 'LocomotiveScroll') {
          locoScroll = window[key];
          break;
        }
      }
    }
  }
  if (locoScroll && locoScroll.on) {
    locoScroll.on('scroll', (obj) => {
      if (obj.scroll && obj.scroll.y > 200) {
        backToTop.style.display = 'block';
      } else {
        backToTop.style.display = 'none';
      }
    });
    backToTop.addEventListener('click', function() {
      locoScroll.scrollTo(0, { duration: 800, disableLerp: true });
    });
  } else {
    // Fallback classique
    window.addEventListener('scroll', function() {
      if (window.scrollY > 200) {
        backToTop.style.display = 'block';
      } else {
        backToTop.style.display = 'none';
      }
    });
    backToTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});