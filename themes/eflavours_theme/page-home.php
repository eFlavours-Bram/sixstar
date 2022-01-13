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
    <?php 
    $tax_query[] = array(
      'taxonomy' => 'product_visibility',
      'field'    => 'name',
      'terms'    => 'featured',
      'operator' => 'IN', // or 'NOT IN' to exclude feature products
    );
    $query = new WP_Query( array(
      'post_type'           => 'product',
      'post_status'         => 'publish',
      'ignore_sticky_posts' => 1,
      'posts_per_page'      => 9,
      'order'               => 'ASC',
      'tax_query'           => $tax_query // <===
    ) );
      if ($query->have_posts()) :
        while ($query->have_posts()) :
          $query->the_post(); 
          get_template_part('loop','productcard');
        endwhile;
        wp_reset_postdata();
      endif;
    ?>
    <!-- exemple kijker CTA KAART -->
    <?php 
    
    if (have_rows('highlight_discover')) :
      while (have_rows('highlight_discover')) :
        the_row();
        get_template_part('loop', 'discover');
      endwhile;
    endif;

    ?>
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
    <?php 
    $cats = get_categories('taxonomy=product_cat&type=product');
    foreach ($cats as $cat) : ?>
      <div class="kaart-category">
        <a href="/product-category/<?php echo $cat->slug; ?>" class="foto-cont">
        <?php $thumbnail_id = get_woocommerce_term_meta( $cat->term_id, 'thumbnail_id', true );
              $image = wp_get_attachment_url( $thumbnail_id ); ?>
          <img src="<?php echo $image; ?>" alt="" />
        </a>
        <p class="category-name"><?php echo $cat->name; ?></p>
      </div>
    <?php 
    endforeach;
    ?>
    
  </div>
</section>


<?php
get_footer();