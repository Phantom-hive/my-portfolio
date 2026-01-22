 $(window).scroll(function() {
    var scrollDistance = $(window).scrollTop();

    $('section').each(function(i) {
      if ($(this).position().top <= scrollDistance) {
        $('.aside .nav li a.active').removeClass('active');
        $('.aside .nav li a').eq(i).addClass('active');
      }
    });
  }).scroll();

  // Smooth scrolling for navigation links
  $('.aside .nav li a').click(function(e) {
    e.preventDefault();
    var target = $(this).attr('href');
    $('html, body').animate({
      scrollTop: $(target).offset().top
    }, 500);
  });

  // Toggle mobile navigation
  $('.mobile-nav-toggle').click(function() {
    $('.aside .nav').toggleClass('open');
  });

  // Close mobile navigation on link click
  $('.aside .nav li a').click(function() {
    $('.aside .nav').removeClass('open');
  });

  /* ============================== 
   Mobile Menu Toggle Logic 
============================== */
const navToggler = document.querySelector(".nav-toggler");
const aside = document.querySelector(".aside");

navToggler.addEventListener("click", () => {
    aside.classList.toggle("open");
    navToggler.classList.toggle("open");
});

// Close menu when a link is clicked (optional but good for UX)
const navLinks = document.querySelectorAll(".nav li a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if(window.innerWidth < 1200) {
            aside.classList.remove("open");
            navToggler.classList.remove("open");
        }
    })
});