const navToggler = document.querySelector('.nav-toggler');
const navMenu = document.querySelector('.site-navbar ul');
const navLinks = document.querySelectorAll('.site-navbar a');

// load all event listners
allEventListners();

// functions of all event listners
function allEventListners() {
  // toggler icon click event
  navToggler.addEventListener('click', togglerClick);
  // nav links click event
  navLinks.forEach( elem => elem.addEventListener('click', navLinkClick));
}

// togglerClick function
function togglerClick() {
  navToggler.classList.toggle('toggler-open');
  navMenu.classList.toggle('open');
}

// navLinkClick function
function navLinkClick() {
  if(navMenu.classList.contains('open')) {
    navToggler.click();
  }
}
// nav bar completed
//hero section
function swapImage() {
    var image = document.getElementById("mainimg").src = "https://occasionsfinejewelry.com/cdn/shop/articles/fashion-on-wood_Large_ec435937-4a98-47d9-b46f-30b67de86c64.jpg?v=1707699098"
    console.log(image)
}
// hover effect func
function hoverEffect(div) {
  div.style.transform = "scale(1.1)";
  div.style.transition = "0.3s";
  div.style.border = "2px solid #000000";
  div.style.borderRadius = "8px"
}
// // reverse hover
// function reverseHover(div) {
//   div.style.transform = "scale(-2)";
//   div.style.transition = "0.3s";
// }