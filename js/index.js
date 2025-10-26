// Bouton retour en haut compatible Locomotive Scroll
document.addEventListener('DOMContentLoaded', function() {
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    scroll.on('scroll', (obj) => {
      if (obj.scroll && obj.scroll.y > 200) {
        backToTop.style.display = 'block';
      } else {
        backToTop.style.display = 'none';
      }
    });
    backToTop.addEventListener('click', function() {
      scroll.scrollTo(0, { duration: 800, disableLerp: true });
    });
  }
});

const scroll = new LocomotiveScroll({
  el: document.querySelector("[data-scroll-container]"),
  smooth: true,
  tablet: { smooth: true },
  smartphone: { smooth: true },
});

// Gestion des liens de nav pour scroll animé
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('nav.main-nav a[data-scroll-to]').forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href').replace('#', '');
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        scroll.scrollTo(target, { duration: 900, offset: 0 });
      }
    });
  });
});

// Body color
scroll.on("scroll", () => {
  if (document.querySelector("#color.is-inview")) {
    document.body.style.background = "#000101";
    document.body.style.color = "#fefeff";

  
    document.querySelectorAll("footer a").forEach((link) => {
      link.style.color = "#fefeff";
    });
  } else {
    document.body.style.background = "#fefeff";
    document.body.style.color = "#000101";

    
    document.querySelectorAll("footer a").forEach((link) => {
      link.style.color = "#000101";
    });
  }
});
