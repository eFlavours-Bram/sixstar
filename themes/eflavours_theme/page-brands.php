<?php /* Template Name: Brands */ ?>
<?php
get_header(); ?>

<section class="breadcrumbs wrap">
<?php echo do_shortcode("[breadcrumb]"); ?>
</section>
<section class="wrap">
  <div class="headers">
    <h3><?php _e('Brands','sixstar'); ?></h3>
  </div>
  <div class="product-categories">
    <!-- exemple Category KAART -->
    <?php 
    $brands = get_categories('taxonomy=brands&type=product&parent=0');
    foreach ($brands as $brand) : ?>
      <div class="kaart-category">
        <a href="/brands/<?php echo $brand->slug; ?>" class="foto-cont">
          <img src="<?php echo the_field('brand_image', $brand); ?>" alt="" />
        </a>
        <p class="category-name"><?php echo $brand->name; ?></p>
      </div>
    <?php 
    endforeach;
    ?>
    
  </div>
</section>

<?php
get_footer();
?>