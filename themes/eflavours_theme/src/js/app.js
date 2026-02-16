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

function debounce(fn, delay) {
  let timer = null;
  return function () {
    clearTimeout(timer);
    const context = this;
    const args = arguments;
    timer = setTimeout(() => fn.apply(context, args), delay);
  };
}

$(document).ready(function () {
  $(function () {
    objectFitImages();
  });

  $(".hamburger").click(function () {
    $(this).toggleClass("open");
    $("#mobile-menu").toggleClass("open");
  });

  $("#filter-toggle").click(function (e) {
     e.preventDefault();
    $("body").toggleClass("filters-open");
  });

  $('.side-menu-filter .filter-close').on('click', function () {
      $('body').removeClass('filters-open');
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

  const $menu = $('nav.product-category-menu');
  if (!$menu.length) return;

  $menu.find('li').each(function () {
      const $li = $(this);
      const $children = $li.children('ul.children');
      if (!$children.length) return;

      const $link = $li.children('a');

      // Voeg chevron buiten link
      const $chevron = $('<span class="chevron"></span>');
      $link.after($chevron); // naast link, niet erin

      // Init: open current-cat path
      if (
          $li.hasClass('current-cat') ||
          $li.hasClass('current-cat-parent') ||
          $li.hasClass('current-cat-ancestor')
      ) {
          $li.addClass('open');
      }

      // Toggle submenu bij chevron click
      $chevron.on('click', function (e) {
          e.stopPropagation(); // link niet triggeren
          $li.toggleClass('open');
      });
  });

});

$(document).on('click', 'body.filters-open::before', function () {
    $('body').removeClass('filters-open');
});

$(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
        $('body').removeClass('filters-open');
    }
}); 

$(document).on('click', function (e) {
    if (
        $('body').hasClass('filters-open') &&
        !$(e.target).closest('.side-menu-filter, .open-filters').length
    ) {
        $('body').removeClass('filters-open');
    }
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

/**************************************************************
 * Utility: call REST endpoint
 *************************************************************/
function fetchMotorData(params, callback) {
  fetch(`/wp-json/sixstar/v1/filter-parts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(params)
  })
    .then((res) => res.json())
    .then((data) => callback(data))
    .catch((err) => console.error("REST ERROR:", err));
}

/**************************************************************
 * BRAND CHANGED → Get Types
 *************************************************************/
$(document).on(
  "change",
  "#brands",
  debounce(function () {
    const brands = $("#brands").val();

    fetchMotorData(
      { brands },
      function (data) {
        // Build TYPES dropdown
        let html =
          `<select id="types" name="types"><option value="">All Types</option>`;
        for (const slug in data.types) {
          html += `<option value="${slug}">${data.types[slug]}</option>`;
        }
        html += `</select>`;

        document.querySelector(".filter-types").innerHTML = html;

        // Reset years
        document.querySelector(".filter-years").innerHTML = "";
      }
    );
  }, 300)
);

/**************************************************************
 * TYPE CHANGED → Get Years
 *************************************************************/
$(document).on(
  "change",
  "#types",
  debounce(function () {
    const brands = $("#brands").val();
    const types = $("#types").val();

    fetchMotorData(
      { brands, types },
      function (data) {
        // Build YEARS dropdown
        let html =
          `<select id="years" name="years"><option value="">All Years</option>`;
        for (const slug in data.years) {
          html += `<option value="${slug}">${data.years[slug]}</option>`;
        }
        html += `</select>`;

        document.querySelector(".filter-years").innerHTML = html;
      }
    );
  }, 300)
);

/**************************************************************
 * YEAR CHANGED → Final Redirect URL
 *************************************************************/
$(document).on(
  "change",
  "#years",
  debounce(function () {
    const brands = $("#brands").val();
    const types = $("#types").val();
    const years = $("#years").val();

    $(".parts-finder-content").addClass("loading-background");

    fetchMotorData(
      { brands, types, years },
      function (data) {
        if (data && data.link) {
          window.location.href = data.link;
        } else {
          alert("No result URL returned.");
        }
      }
    );
  }, 300)
);