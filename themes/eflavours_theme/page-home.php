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
      while (have_rows('slider')) : the_row(); ?>
        <div class="myslide">
          <div class="myslide-content">
            <h1>
              <?php the_sub_field('slider_title'); ?>
            </h1>
            <p>
              <?php the_sub_field('slider_content'); ?>
            </p>
            <?php $link = get_sub_field('slider_button'); ?>
            <a href="<?php echo esc_url($link['url']) ?>" class="btn"><?php echo esc_html($link['title']); ?></a>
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
    $query = new WP_Query(array(
      'post_type'           => 'product',
      'post_status'         => 'publish',
      'ignore_sticky_posts' => 1,
      'posts_per_page'      => 8,
      'order'               => 'ASC',
      'tax_query'           => $tax_query // <===
    ));
    if ($query->have_posts()) :
      while ($query->have_posts()) :
        $query->the_post();
        get_template_part('loop', 'productcard');
      endwhile;
      wp_reset_postdata();
    endif;
    ?>
  </div>
  <div class="kijker cta">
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
    <?php
    $args = array(
      'orderby' => 'name',
      'order' => 'ASC',
      'meta_query' => array(
        array(
           'key'       => 'Collection_on_homepage',
           'value'     => '1',
           'compare'   => '='
        )
      )
    );
    $collections = get_terms('collection', $args);
    if (!empty($collections)) :
      foreach ($collections as $collection) : ?>
        <div class="banner <?php if ($wp_query->current_post % 2 == 1) {
                              echo 'right';
                            } ?>">
          <div class="banner-content">
            <h2>
              <?php echo the_field('collection_title', $collection); ?>
            </h2>
            <p>
              <?php echo $collection->description; ?>
            </p>
            <a href="<?php echo get_term_link($collection); ?>" class="btn">Shop the <?php echo $collection->name; ?> Collection</a>
          </div>
          <div class="banner-foto">
            <img src="<?php echo the_field('collection_image', $collection); ?>" alt="" />
          </div>
        </div>
    <?php
      endforeach;
      wp_reset_postdata();
    endif;
    ?>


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
    $cats = get_categories('taxonomy=product_cat&type=product&parent=0');
    foreach ($cats as $cat) : ?>
      <div class="kaart-category">
        <a href="/category/<?php echo $cat->slug; ?>" class="foto-cont">
          <?php $thumbnail_id = get_woocommerce_term_meta($cat->term_id, 'thumbnail_id', true);
          $image = wp_get_attachment_url($thumbnail_id); ?>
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
