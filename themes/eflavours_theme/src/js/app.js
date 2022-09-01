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
    Cookies.set("mini_banner", "true");
  });

  // polyfill();
  elementScrollIntoView(document.querySelector("#top"), {
    behavior: "smooth",
    block: "center",
    inline: "center",
  });

  $(".size_modal_btn").click(function () {
    $(".modal").addClass("bg-active");
  });
  $(".size_modal_close").click(function () {
    $(".modal").removeClass("bg-active");
  });
});

$(document).ready(function () {
  //slider
  $(".slick-for").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: ".slick-nav",
  });
  $(".slick-nav").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: ".slick-for",
    dots: false,
    arrows: false,
    focusOnSelect: true,
  });
});

$(document).ready(function () {
  $(".landing-slider").slick({
    dots: true,
    arrows: false,
  });
});

$(document).ready(function () {
  $(".search-btn").click(function () {
    $(".aws-search-form").toggleClass("active");
    $(this).toggleClass("open");
  });
});

$(document).ready(function () {
  $("#show-moto .button").click(function () {
    if ($(".motorcycles").hasClass("open")) {
      $(".motorcycles").removeClass("open");
      $("#show-moto .button").text("Show all");
    } else {
      $(".motorcycles").addClass("open");
      $("#show-moto .button").text("Hide some");
    }
  });
});

$(document).ready(function () {
  $(".archive .sidebar_menu > li b").click(function (e) {
    e.preventDefault();
    $(".sidebar_submenu").toggleClass("open");
  });
});

$(document).ready(function () {
  const max = $(".input-text.qty").attr("max");
  $(".input-text.qty").on("change", function () {
    var val = $(".input-text.qty").val();
    //console.log(max, val);
    if (val >= max) {
      console.log("less or even");
      $(".checkout-button").removeClass("disabled");
    } else {
      console.log("more");
      $(".checkout-button").addClass("disabled");
    }
  });
});

$("#brands").change(function () {
  var brands = $("#brands").val();
  var types = $("#types select").val();
  var years = $("#years select").val();
  //console.table(subjects, types);

  var data = {
    action: "filter_parts_brands",
    brands: brands,
    types: types,
    years,
    years,
  };
  $.ajax({
    url: ajax_object.ajax_url,
    dataType: "json",
    data: data,
    type: "POST",
    success: function (data) {
      //console.table(data.types);
      var types =
        '<select name="types" id="types"><option value="">All Types</option>';
      for (let type in data.types) {
        types += `<option value="${type}">${data.types[type]}</option>`;
      }
      types += "</select>";
      document.querySelector(".filter-types").innerHTML = types;
      document.querySelector(".filter-years").innerHTML = "";
    },
  });
});

$("#types").change(function () {
  var brands = $("#brands").val();
  var types = $("#types select").val();
  var years = $("#years select").val();
  //console.table(subjects, types);

  var data = {
    action: "filter_parts_types",
    brands: brands,
    types: types,
    years,
    years,
  };
  $.ajax({
    url: ajax_object.ajax_url,
    data: data,
    dataType: "json",
    type: "POST",
    success: function (data) {
      //console.table(data.years);
      var years =
        '<select name="years" id="years"><option value="">All Years</option>';
      for (let year in data.years) {
        years += `<option value="${year}">${data.years[year]}</option>`;
      }
      years += "</select>";
      document.querySelector(".filter-years").innerHTML = years;
    },
  });
});

$("#years").change(function () {
  var brands = $("#brands").val();
  var types = $("#types select").val();
  var years = $("#years select").val();
  $('.parts-finder-content').addClass('loading-background');

  var data = {
    action: "filter_parts_years",
    brands: brands,
    types: types,
    years,
    years,
  };
  $.ajax({
    url: ajax_object.ajax_url,
    data: data,
    type: "POST",
    success: function (data) {
      if (data) {
        window.location.href = data;
      }
      if (data.indexOf("https://") >= 0) {
        window.location.href = data;
      } else {
        alert(data);
      }
    },
  });
});

