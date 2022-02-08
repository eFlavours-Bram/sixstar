import $ from "jquery";
import "jquery-ui/ui/widgets/tabs";
import "slick-carousel";
import objectFitImages from "object-fit-images";
// import { polyfill } from "seamless-scroll-polyfill";
import { elementScrollIntoView } from "seamless-scroll-polyfill";

// $(document).on("click", 'a[href^="#"]', function (event) {
//   event.preventDefault();

//   $("html, body").animate(
//     {
//       scrollTop: $($.attr(this, "href")).offset().top,
//     },
//     500
//   );
// });

$(document).ready(function () {
  $(function () {
    objectFitImages();
  });

  $(".hamburger").click(function () {
    $(this).toggleClass("open");
    $("#mobile-menu").toggleClass("open");
  });

  $("#search-icon-mobile").click(function () {
    $("#searchbar-mobile").toggleClass("open");
  });
  $(".cross-img").click(function () {
    $(".mini-popup").toggleClass("close");
    Cookies.set('mini_banner', "true");
  });

  // polyfill();
  elementScrollIntoView(document.querySelector("#top"), { behavior: "smooth", block: "center", inline: "center" });
});

$(document).ready(function () {
  //slider 
  $('.slick-for').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: '.slick-nav'
  });
  $('.slick-nav').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: '.slick-for',
    dots: false,
    arrows: false,
    // focusOnSelect: true
  });
});

$(document).ready(function () {
  $('.landing-slider').slick({
    dots: true,
    arrows: false,
  });
});

$(document).ready(function () {
  $('.search-btn').click(function () {
    $('.aws-search-form').toggleClass('active');
    $(this).toggleClass('open');
  });
});

$(document).ready(function () {
  $('.archive .sidebar_menu > li').click(function (e) {
    e.preventDefault();
    $('.sidebar_submenu').toggleClass('open');
    console.log("sidebar open")
  });
});

