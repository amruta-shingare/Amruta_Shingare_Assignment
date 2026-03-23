let header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.classList.add("show");
  } else {
    header.classList.remove("show");
  }
});
let images = [
  "images/1.jpg",
  "images/2.jpg",
  "images/3.jpg"
];

let i = 0;
let img = document.getElementById("img");
window.onload = function(){
  img.src = images[i];
};
function show(){
  img.style.opacity = 0;

  setTimeout(() => {
    img.src = images[i];
    img.style.opacity = 1;
  }, 200);
}

function next(){
  i = (i + 1) % images.length;
  show();
}

function prev(){
  i = (i - 1 + images.length) % images.length;
  show();
}
let zoom = document.getElementById("zoom");

img.addEventListener("mousemove", (e) => {
  zoom.style.display = "block";
  zoom.style.backgroundImage = `url(${img.src})`;
  zoom.style.backgroundSize = "800px 600px";

  let x = e.offsetX;
  let y = e.offsetY;

  zoom.style.backgroundPosition = `-${x * 2}px -${y * 2}px`;
});

img.addEventListener("mouseleave", () => {
  zoom.style.display = "none";
});