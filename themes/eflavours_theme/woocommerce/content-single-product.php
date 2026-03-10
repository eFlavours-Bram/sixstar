<?php
/**
 * The template for displaying product content in the single-product.php template
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/content-single-product.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see     https://docs.woocommerce.com/document/template-structure/
 * @package WooCommerce\Templates
 * @version 3.6.0
 */

defined( 'ABSPATH' ) || exit;

global $product;

/**
 * Hook: woocommerce_before_single_product.
 *
 * @hooked woocommerce_output_all_notices - 10
 */
do_action( 'woocommerce_before_single_product' );

if ( post_password_required() ) {
	echo get_the_password_form(); // WPCS: XSS ok.
	return;
}
?>
<section class="wrap">
    <div id="product-<?php the_ID(); ?>" class="product">
        <div class="hide-vanaf-tablet">
            <h3><?php the_title(); ?></h3>
            <?php wc_get_template( 'single-product/meta.php' ); ?>
        </div>
        <div class="product-fotos">
            <?php
            /**
             * Hook: woocommerce_before_single_product_summary.
             *
             * @hooked woocommerce_show_product_sale_flash - 10
             * @hooked woocommerce_show_product_images - 20
             */
            wc_get_template( 'single-product/product-image.php' ); 
            ?>
        </div>
        <div class="product-detail">
            <?php
            /**
             * Hook: woocommerce_single_product_summary.
             *
             * @hooked woocommerce_template_single_title - 5
             * @hooked woocommerce_template_single_rating - 10
             * @hooked woocommerce_template_single_price - 10
             * @hooked woocommerce_template_single_excerpt - 20
             * @hooked woocommerce_template_single_add_to_cart - 30
             * @hooked woocommerce_template_single_meta - 40
             * @hooked woocommerce_template_single_sharing - 50
             * @hooked WC_Structured_Data::generate_product_data() - 60
             */
            wc_get_template( 'single-product/title.php' ); 
            wc_get_template( 'single-product/meta.php' ); 
            wc_get_template( 'single-product/short-description.php' );
            wc_get_template( 'single-product/price.php' ); 
            $pid = $product->get_id();
            if ( get_field( 'product_pickup', $pid ) ) {
                echo '<p class="product-pickup-message">'.__('This product can only be bought in our physical shop','sixstar').'</p>';
            } else {
                do_action( 'woocommerce_' . $product->get_type() . '_add_to_cart' );  
            }
            //do_action( 'woocommerce_single_product_summary' );
            $terms = get_field('product_related_motorcycle');
            if ($terms) :
            echo '<b>Suitable for motorcycle: </b><div class="motorcycles">';
                foreach ($terms as $term) :
                    echo '<p class="motorcycle">'.get_the_title( $term ).'</p>';
                endforeach;
            echo '</div>';
            echo '<div id="show-moto"><div class="button">Show all</div></div>';
            endif;
            ?>
        </div>

           
    </div>
</section>
<section class="product-info wrap">
    <div class="left">
        <?php wc_get_template( 'single-product/tabs/description.php' );  ?>
    </div>
    <div class="right">
    <?php if(get_field('show_size_guide')): ?>
      <p class="product-detail-header"><?php _e('Size Guide','sixstar'); ?></p>
      <img class="size_modal_btn" src="<?php echo the_field('image_size_guide') ?>" alt="" />
    <?php endif; ?>
      <?php echo get_field('right_shipping', 'options') ?>
    </div>
</section>
<section class="wrap sec-margin">
<?php
$upsells = $product->get_upsell_ids();
if ( $upsells ) :
    woocommerce_upsell_display();
else :
    woocommerce_related_products( array(
        'posts_per_page' => 8,
        'orderby'        => 'date',
        'order'          => 'DESC',
    ) );
endif; ?>
</section>
<?php if (get_field('show_size_guide')):?>
<div class="modal">
  <div id="size_modal" class="size_modal" >
          <div class="size_modal_close">X</div>
          <img src="<?php echo the_field('image_size_guide') ?>" alt="">
  </div>
</div>
<?php endif; ?>
<?php do_action( 'woocommerce_after_single_product' ); ?>
