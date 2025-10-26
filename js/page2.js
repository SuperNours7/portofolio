// page2.js
const scroll = new LocomotiveScroll({
  el: document.querySelector("[data-scroll-container]"),
  smooth: true,
  tablet: { smooth: true },
  smartphone: { smooth: true },
});


document.body.style.background = "#000101";
document.body.style.color = "#fefeff";


document.addEventListener("DOMContentLoaded", function () {
  
  const fixTopEdge = document.createElement("div");
  fixTopEdge.style.cssText =
    "position: fixed; top: 0; left: 0; right: 0; height: 5px; background: #000101; z-index: 999;";
  document.body.appendChild(fixTopEdge);
});
