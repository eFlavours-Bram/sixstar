<?php /* Template Name: Collections */ ?>
<?php
get_header(); ?>

<section class="breadcrumbs wrap">
  <?php echo do_shortcode("[breadcrumb]"); ?>
</section>
<section>
  <div class="headers">
    <h3><?php _e('Our collections','sixstar'); ?></h3>
  </div>

  <div class="banners">
    <?php
    $args = array(
      'orderby' => 'name',
      'order' => 'ASC',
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
<?php
get_footer();
?>