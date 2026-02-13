// Navbar
var navLinks = document.getElementsByClassName("nav-link");
var sections = document.getElementsByTagName("section"); 

function updateActiveLink() {
  var scrollPos = window.scrollY; 
  var currentIndex = 0;

  for(var i = 0; i < sections.length; i++){
    if(scrollPos >= i * 500){ 
      currentIndex = i;
    }
  }

  for(var i = 0; i < navLinks.length; i++){
    if(i === currentIndex){
      navLinks[i].classList.add("active");
    } else {
      navLinks[i].classList.remove("active");
    }
  }
}
window.onscroll = updateActiveLink;
updateActiveLink();

//dark
let themeButton = document.getElementById("theme-toggle-button");

function changeTheme(){
    themeButton.addEventListener("click", function(){
        document.documentElement.classList.toggle("dark");
    });
}
if(themeButton){
    changeTheme();

}

// Sidebar Toggle 
var toggleBtn = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");
 
function openSidebar() {
  sidebar.classList.remove("translate-x-full");
  sidebar.setAttribute("aria-hidden","false");
}
function closeSidebar() {
  sidebar.classList.add("translate-x-full");
  sidebar.setAttribute("aria-hidden","true");
}
if(toggleBtn) toggleBtn.addEventListener("click", openSidebar);
if(closeBtn) closeBtn.addEventListener("click", closeSidebar);

//  Fonts 
var fontButtons = document.querySelectorAll(".font-option");
var fonts = {
  tajawal: "'Tajawal', sans-serif",
  cairo: "'Cairo', sans-serif",
  alexandria: "'Alexandria', sans-serif"
};

for(var i=0;i<fontButtons.length;i++){
  fontButtons[i].addEventListener("click", function(){
    var selectedFont = this.getAttribute("data-font");
    for(var j=0;j<fontButtons.length;j++){
      fontButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    document.body.style.fontFamily = fonts[selectedFont];
  });
}

// Colors 
var colorsGrid = document.getElementById("theme-colors-grid");
var colors = ["#6366f1","#22c55e","#ef4444","#f59e0b","#06b6d4","#8b5cf6","#ec4899","#0ea5e9"];

for(var k=0;k<colors.length;k++){
  var btn = document.createElement("button");
  btn.className = "w-8 h-8 rounded-full border-2 border-white shadow hover:scale-110 transition";
  btn.style.backgroundColor = colors[k];

  (function(clr){
    btn.addEventListener("click", function(){ applyThemeColor(clr); });
  })(colors[k]);

  colorsGrid.appendChild(btn);
}

// colorChangingElements
var colorChangingElements = [];
var colorChangingElements = document.querySelectorAll(
  "h1, h2, h3, h4, i, button, .my-class, #my-id"
);
var originalColors = [];

for(var i=0;i<colorChangingElements.length;i++){
  var el = colorChangingElements[i];
  originalColors.push({
    el: el,
    color: window.getComputedStyle(el).color,
    backgroundColor: window.getComputedStyle(el).backgroundColor,
    borderColor: window.getComputedStyle(el).borderColor
  });
}

// applyThemeColor
function applyThemeColor(color){
  for(var i = 0; i < colorChangingElements.length; i++){
    var item = colorChangingElements[i];

    if(item.tagName == "H1") item.style.color = color;
    if(item.tagName == "H2") item.style.color = color;
    if(item.tagName == "H3") item.style.color = color;
    if(item.tagName == "H4") item.style.color = color;
    if(item.tagName == "I")  item.style.color = color;
    if(item.tagName == "BUTTON") item.style.borderColor = color;
    if(item.getAttribute("data-theme") != null){
      item.style.backgroundColor = color;
      item.style.color = "#fff";
    }
  }
}


// Reset
var resetBtn = document.getElementById("reset-settings");
var defaultFont = "'Tajawal', sans-serif";
if(resetBtn){
  resetBtn.addEventListener("click", function(){
    document.body.style.fontFamily = defaultFont;
    for(var i = 0; i < fontButtons.length; i++){
      fontButtons[i].classList.remove("active");
    }
    for(var i = 0; i < colorChangingElements.length; i++){
      var item = colorChangingElements[i];
      item.style.color = originalColors[i].color;
      item.style.backgroundColor = originalColors[i].backgroundColor;
      item.style.borderColor = originalColors[i].borderColor;
    }
  });
}


//Testmonials
var carousel = document.getElementById("testimonials-carousel");
var cards = carousel.getElementsByClassName("testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.getElementsByClassName("carousel-indicator");

var totalCards = cards.length;
var currentIndex = 0; 
function updateCarousel() {
  
  for (var i = 0; i < cards.length; i++) {
    cards[i].style.display = "none";
  }
}

  for (var i = 0; i < 3; i++) {
    var idx = currentIndex + i;
                                   
    if (idx < totalCards) {
      cards[idx].style.display = "inline-block";
    }

  for (var i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("bg-accent");
  }
  if (indicators[currentIndex]) {
    indicators[currentIndex].classList.add("bg-accent");
  }
}


nextBtn.onclick = function () {
  currentIndex += 1; 
  if (currentIndex > totalCards - 3) currentIndex = 0; 
  updateCarousel();
};


prevBtn.onclick = function () {
  currentIndex -= 1;
  if (currentIndex < 0) currentIndex = totalCards - 3;
  if (currentIndex < 0) currentIndex = 0;
  updateCarousel();
};


for (var i = 0; i < indicators.length; i++) {
  indicators[i].onclick = function () {
    currentIndex = parseInt(this.getAttribute("data-index"));
    updateCarousel();
  };
}


setInterval(function () {
  currentIndex += 1;
  if (currentIndex > totalCards - 3) currentIndex = 0;
  updateCarousel();
}, 10000);

updateCarousel();

//Portfolio 

  var portfolioTabs = document.querySelectorAll('.portfolio-tab');
  var portfolioContents = document.querySelectorAll('.portfolio-content');

  for (var i = 0; i < portfolioTabs.length; i++) {
    portfolioTabs[i].addEventListener('click', function(e) {
      e.preventDefault();

      for (var j = 0; j < portfolioTabs.length; j++) {
        portfolioTabs[j].classList.remove('active');
      }
      this.classList.add('active');

      var target = this.getAttribute('data-target');
      for (var k = 0; k < portfolioContents.length; k++) {
        if (portfolioContents[k].id === target) {
          portfolioContents[k].style.display = 'block';
        } else {
          portfolioContents[k].style.display = 'none';
        }
      }
    });
  }

  var testimonials = document.querySelectorAll('.testimonial-item');
  var testimonialIndex = 0;
  var testimonialNext = document.querySelector('.testimonial-next');
  var testimonialPrev = document.querySelector('.testimonial-prev');

  function showTestimonial(index) {
    for (var i = 0; i < testimonials.length; i++) {
      testimonials[i].style.display = 'none';
    }
    testimonials[index].style.display = 'block';
  }

  if (testimonials.length > 0) {
    showTestimonial(testimonialIndex);
  }

  if (testimonialNext) {
    testimonialNext.addEventListener('click', function() {
      testimonialIndex++;
      if (testimonialIndex >= testimonials.length) {
        testimonialIndex = 0;
      }
      showTestimonial(testimonialIndex);
    });
  }

  if (testimonialPrev) {
    testimonialPrev.addEventListener('click', function() {
      testimonialIndex--;
      if (testimonialIndex < 0) {
        testimonialIndex = testimonials.length - 1;
      }
      showTestimonial(testimonialIndex);
    });
  }

  var gearBtn = document.getElementById('settings-toggle');
  var sidebar = document.getElementById('settings-sidebar');
  var closeSidebarBtn = document.getElementById('close-settings');

  if (gearBtn) {
    gearBtn.addEventListener('click', function() {
      sidebar.classList.remove('translate-x-full');
      sidebar.setAttribute('aria-hidden', 'false');
    });
  }

  if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener('click', function() {
      sidebar.classList.add('translate-x-full');
      sidebar.setAttribute('aria-hidden', 'true');
    });
  }

  var scrollBtn = document.getElementById('scroll-top');

  if (scrollBtn) {
    scrollBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('nav a');

  window.addEventListener('scroll', function() {
   var scrollY = window.scrollY;


    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      var sectionTop = section.offsetTop - 80;
      var sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        for (var j = 0; j < navLinks.length; j++) {
          navLinks[j].classList.remove('active');
        }

        var id = section.getAttribute('id');
        for (var j = 0; j < navLinks.length; j++) {
         if (navLinks[j].dataset.link === section.id) {
           navLinks[j].classList.add('active');
       }
      }

      }
    }
  });

  var filters = document.querySelectorAll('.portfolio-filter');
  var items = document.querySelectorAll('.portfolio-item');

  for (var i = 0; i < filters.length; i++) {
    filters[i].addEventListener('click', function() {

      for (var j = 0; j < filters.length; j++) {
        filters[j].classList.remove('active');
        filters[j].setAttribute('aria-pressed', 'false');
      }

      this.classList.add('active');
      this.setAttribute('aria-pressed', 'true');

      var filter = this.getAttribute('data-filter');

      for (var k = 0; k < items.length; k++) {
        var category = items[k].getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          items[k].classList.remove('hidden');
        } else {
          items[k].classList.add('hidden');
        }
      }
    });
  }


// scroll 
var scrollBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.remove("opacity-100", "visible");
    scrollBtn.classList.add("opacity-0", "invisible");
  }
});

scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
