let navbar= document.querySelector('.navbar');
document.querySelector('#menu-btn').onclick = () =>{
  navbar.classList.toggle('active')
   searchForm.classList.remove('active')
    cartItem.classList.remove('active')
}
let searchForm= document.querySelector('.search-form');
document.querySelector('#search-btn').onclick= () =>{
  searchForm.classList.toggle('active')
   navbar.classList.remove('active')
    cartItem.classList.remove('active')
}

let cartItem= document.querySelector('.cart-items-container');
document.querySelector('#cart-btn').onclick= () =>{
  cartItem.classList.toggle('active')
   navbar.classList.remove('active')
   searchForm.classList.remove('active')
}

window.onscroll = () =>{
   navbar.classList.remove('active')
   searchForm.classList.remove('active')
    cartItem.classList.remove('active')
}
// ___________________________________________

let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    
    slides[i].style.display = "none";  
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}    
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
  setTimeout(showSlides, 2000); // Change image every 2 seconds
}
// ___________________________________________


// var user = document.getElementById("user-plus")
// console.log(user);
// if (toggle.checked) {
//     console.log("Background active (toggle ON)");
// } else {
//     console.log("Background OFF");
// }
 
  
  const checkbox = document.getElementById('toggleCheckbox');

checkbox.addEventListener('change', () => {
  if (checkbox.checked) {
       document.body.style.backgroundColor = "#ebe2e2ff";
    document.body.style.color = "black";
     document.documentElement.style.setProperty('--bg', 'white');
    document.documentElement.style.setProperty('--main-color', '#5c421fff'); // optional
    document.documentElement.style.setProperty('--black', '#ebe2e2ff'); // optional
    document.documentElement.style.setProperty('--border', '0.1rem solid rgba(0,0,0,.3)');
    document.documentElement.style.setProperty('--preview-bg', '#ac7434ff')
    document.documentElement.style.setProperty('--light', 'black')
  // ----------------------change icon on hover 
    var box =document.getElementsByClassName('icons-box')
    
    
    for(var i=0;i<box.length;i++){
 box[i].addEventListener("mouseenter", function ()  {
  this.style.color="white"

});

box[i].addEventListener("mouseleave", function ()  {
  this.style.color = "#ac7434ff"; // hover hatay to shadow bhi hat jaye
});
    }
   
//-----------------------------change para
var para = document.getElementsByClassName('review-para')
console.log(para);

for(var i=0;i<para.length; i++){
  console.log(para[i]);
  
para[i].style.color ="black"
}
//------------------change image
var qoute = document.getElementsByClassName('quote')
// console.log(qoute.src);

// console.log(qoute.childNodes[1]);

for(i=0 ; i<qoute.length;i++){
qoute[i].src ="images/blk-qoute-removebg-preview.png"
}
    // box.style.boxShadow ="rgba(204, 133, 52, 0.98) 0px 7px 29px 0px"

   //------------------change footer

   var footer =document.getElementById('footer')
   footer.style.backgroundImage ="url('images/footer-bg.jpg')"
   footer.style.backgroundSize= "cover"
  //  hide slide show
var slideshow=document.getElementById('slideshow-container')
slideshow.style.display="none"
var hero=document.getElementById("hero-image")
hero.style.display="block"
  } else {
  document.body.style.backgroundColor = "black";
    document.body.style.color = "white"; // optional, text color change
    document.documentElement.style.setProperty('--bg', '#010103');
    document.documentElement.style.setProperty('--main-color', '#d3ad7f');
    document.documentElement.style.setProperty('--black', '#13131a');
    document.documentElement.style.setProperty('--border', '0.1rem solid rgba(255,255,255,.3)')
     document.documentElement.style.setProperty('--preview-bg', '#fff')
    document.documentElement.style.setProperty('--light', '#ccc')
var para = document.getElementsByClassName('review-para')
console.log(para);

for(var i=0;i<para.length; i++){
  console.log(para[i]);
  
para[i].style.color ="#ccc"
}
var qoute = document.getElementsByClassName('quote')
for(i=0 ; i<qoute.length;i++){
qoute[i].src ="images/white - qoute.png"
}
// -----------------
 var footer =document.getElementById('footer')
   footer.style.backgroundImage ="none"
  //  ---------------------
  var slideshow=document.getElementById('slideshow-container')
slideshow.style.display="block"
var hero=document.getElementById("hero-image")
hero.style.display="none"
  }
});
// ------------------------------------------------------------------------------------------------------------

// function searchValue(){
// var searchinput= document.getElementById("search-box").value
// console.log(searchinput);
// }

function searchValue() {
  let input = document.getElementById("search-box").value.toLowerCase();
  if (input.trim() === "") return;

  let allItems = [];

  // MENU (card titles)
  document.querySelectorAll(".menu .card-title").forEach(item => {
    allItems.push({ element: item, text: item.innerText.toLowerCase() });
  });

  // PRODUCTS (product names)
  document.querySelectorAll(".products .content h3").forEach(item => {
    allItems.push({ element: item, text: item.innerText.toLowerCase() });
  });

  // BLOGS (blog titles)
  document.querySelectorAll(".blogs .content h3").forEach(item => {
    allItems.push({ element: item, text: item.innerText.toLowerCase() });
  });

  let found = false;

  allItems.forEach(obj => {
    if (obj.text.includes(input)) {
      found = true;

      // highlight effect
      obj.element.style.backgroundColor = "#d3ad7f";
      obj.element.style.padding = "5px";
      obj.element.scrollIntoView({ behavior: 'smooth', block: 'center' });

      setTimeout(() => {
        obj.element.style.backgroundColor = "transparent";
      }, 2000);
    }
  });

  if (!found) {
    alert("No match found!");
  }
}

// -------------------------------------------------------------------------------------------------------------------
 var hotcoffee = {
  Espresso: {
    img: "",
    para: "Strong, concentrated black coffee shot.",
    price: 200,
  },
  "Double Espresso": {
    img: "",
    para: "Two espresso shots.",
    price: 400,
  },
  Latte: {
    img: "",
    para: "Espresso + lots of steamed milk + little foam.",
    price: 200,
  },
  Americano: {
    img: "",
    para: "Espresso + hot water (lighter than espresso).",
    price: 200,
  },
  Cappuccino: {
    img: "",
    para: "Espresso + equal milk + equal foam (more frothy).",
    price: 200,
  },
  Macchiato: {
    img: "",
    para: "Espresso + a small spoon of milk foam.",
    price: 200,
  },
};

function showCards() {
  var mainDiv = document.getElementById("blogs321");
  mainDiv.innerHTML = `<h1 class="heading">our <span>items</span></h1>
                       <div class="box-container"></div>`; // reset content

  var boxContainer = mainDiv.querySelector(".box-container");

  for (var item in hotcoffee) {
    boxContainer.innerHTML += `
      <div class="box">
        <div class="image">
          <img src="${hotcoffee[item].img}" alt="${item}">
        </div>
        <div class="content">
          <a href="#" class="title">${item}</a>
          <span>by admin / 21st nov, 2023</span>
          <p class="review-para">${hotcoffee[item].para}</p>
          <a href="#" class="btn">$${hotcoffee[item].price}</a>
        </div>
      </div>
    `;
  }
}

// call this function when you want to display the hot coffees
showCards();
