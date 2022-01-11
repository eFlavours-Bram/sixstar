<?php
/**
 * The template for displaying all pages
 *
 * This is the template that displays all pages by default.
 * Please note that this is the WordPress construct of pages
 * and that other 'pages' on your WordPress site may use a
 * different template.
 *
 * @link https://developer.wordpress.org/themes/basics/template-hierarchy/
 *
 * @package eflavours_theme
 */

get_header();
?>

<section class="landing">
  <div class="landing-slider">
    <?php 
      if (have_rows('slider')) :
        while( have_rows('slider') ) : the_row(); ?>
          <div class="myslide">
            <div class="myslide-content">
              <h1>
                <?php the_sub_field('slider_title'); ?>
              </h1>
              <p>
                <?php the_sub_field('slider_content'); ?>
              </p>
              <?php $link = get_sub_field('slider_button'); ?>
              <a href="<?php echo esc_url($link['url']) ?>" class="btn"><?php echo esc_html( $link['title']); ?></a>
            </div>
            <div class="myslide-foto">
              <img src="<?php the_sub_field('slider_image'); ?>" alt="" />
            </div>
          </div>
    <?php endwhile;
      endif;
    ?>
  </div>
</section>
<!-- KIJKER -->
<section class="wrap">
  <div class="headers">
    <h3>HIGHLIGHTED PRODUCTS</h3>
  </div>
  <div class="kijker">
    <!-- exemple kijker PRODUCT KAART -->
    <div class="kijker-kaart-product">
      <a href="./product-detail.html" class="foto-cont">
        <img src="./assets/img/kask.png" alt="" />
      </a>
      <p class="product-name">Kenny Performance Helmet Black</p>
      <p class="product-prijs">€58</p>
    </div>
    <div class="kijker-kaart-product">
      <a href="#" class="foto-cont">
        <img src="./assets/img/home-landing.png" alt="" />
      </a>
      <p class="product-name">Kenny Performance Helmet Black</p>
      <p class="product-prijs">€58</p>
    </div>
    <div class="kijker-kaart-product">
      <a href="#" class="foto-cont">
        <img src="./assets/img/home-landing.png" alt="" />
      </a>
      <p class="product-name">Kenny Performance Helmet Black</p>
      <p class="product-prijs">€58</p>
    </div>
    <div class="kijker-kaart-product">
      <a href="#" class="foto-cont">
        <img src="./assets/img/bril.png" alt="" />
      </a>
      <p class="product-name">100% Accuri 2 Black Goggle Silver Mirror</p>
      <p class="product-prijs">€58</p>
    </div>
    <div class="kijker-kaart-product">
      <a href="#" class="foto-cont">
        <img src="./assets/img/suit.png" alt="" />
      </a>
      <p class="product-name">Moto-Master V2 Gold Motocross Chain 520x120</p>
      <p class="product-prijs">€58</p>
    </div>
    <!-- exemple kijker CTA KAART -->
    <div class="kaart-cta">
      <a href="#" class="foto-cont">
        <img src="./assets/img/moto-klein.png" alt="" />
      </a>
      <div class="content">
        <h3>
          <span>DISCOVER</span>
          <span>OUR</span>
          <span>BRANDS</span>
        </h3>
        <div class="brands">
          <img src="./assets/icons/insta-wit.svg" alt="" />
          <img src="./assets/icons/insta-wit.svg" alt="" />
          <img src="./assets/icons/insta-wit.svg" alt="" />
          <img src="./assets/icons/insta-wit.svg" alt="" />
        </div>
        <a href="#" class="btn"> Discover all brands </a>
      </div>
    </div>
    <div class="kaart-cta">
      <a href="#" class="foto-cont">
        <img src="./assets/img/moto-klein.png" alt="" />
      </a>
      <div class="content">
        <h3>
          <span>CHECK OUT</span>
          <span>OUR</span>
          <span>PARTSFINDER</span>
        </h3>
        <div class="brands"></div>
        <a href="#" class="btn"> Discover all brands </a>
      </div>
    </div>
    <div class="kaart-cta">
      <a href="#" class="foto-cont"></a>
      <div class="content">
        <h3>
          <span>CHECK OUT</span>
          <span>ALL</span>
          <span>PRODUCTS</span>
        </h3>
        <div class="brands"></div>
        <a href="#" class="btn"> Discover all brands </a>
      </div>
    </div>
  </div>
</section>
<section class="home-collections">
  <div class="headers">
    <h3>Our collections</h3>
  </div>
  <div class="banners">
    <div class="banner">
      <div class="banner-content">
        <h2>
          <span> FOX </span>
          <span> RACING</span>
          <span>LAUNCHES</span>
          <span>MX21 </span>
          <span> COLLECTION</span>
        </h2>
        <p>
          New Racewear, All New V3 Rs And Legion Off-Road Products Highlight New
          Product Line
        </p>
        <a href="#" class="btn">Shop the MX21 Collection</a>
      </div>
      <div class="banner-foto">
        <img src="./assets/img/flying-motor.png" alt="" />
      </div>
    </div>
    <div class="banner right">
      <div class="banner-content">
        <h2>
          <span> ALPINESTARTS</span>
          <span> TECHSTAR</span>
          <span> VENOM</span>
        </h2>
        <p>
          New Racewear, All New V3 Rs And Legion Off-Road Products Highlight New
          Product Line
        </p>
        <a href="#" class="btn">Shop the MX21 Collection</a>
      </div>
      <div class="banner-foto">
        <img src="./assets/img/collection-black.png" alt="" />
      </div>
    </div>
  </div>
</section>
<!-- categories -->
<section class="wrap">
  <div class="headers">
    <h3>Webshop CATEGORIES</h3>
  </div>
  <div class="product-categories">
    <!-- exemple Category KAART -->
    <?php do_shortcode('[product_categories hide_empty="0"]'); ?>
  </div>
</section>


<?php
get_footer();