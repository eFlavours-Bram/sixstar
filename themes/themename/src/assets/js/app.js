import $ from 'jquery';
//import 'jquery-ui/ui/widgets/tabs'
//import 'slick-carousel';
import objectFitImages from 'object-fit-images';

  $(document).on('click', 'a[href^="#"]', function (event) {
    event.preventDefault();

    $('html, body').animate({
        scrollTop: $($.attr(this, 'href')).offset().top
    }, 500);
  });

  $(document).ready(function () {


      $(function () { objectFitImages() });
        
  });
