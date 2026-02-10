<?php

/**
 * The Template for displaying product archives, including the main shop page which is a post type archive
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/archive-product.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see https://docs.woocommerce.com/document/template-structure/
 * @package WooCommerce\Templates
 * @version 3.4.0
 */

defined('ABSPATH') || exit;

get_header('shop');

?>
<section class="breadcrumbs wrap">
	<div id="primary">
		<div id="main">
			<?php do_action('woocommerce_before_main_content'); ?>
			<?php echo do_shortcode("[breadcrumb]"); ?>
		</div>
	</div>
</section>
<section class="wrap">
	<div class="filters">
		<?php 
		/*global $wp;
		$url = home_url($wp->request);
		if ( strpos($url, '/parts')  == true || is_tax('partsfinder')){ get_template_part('content','partsfinder');}*/ ?>
	</div>	
	<div class="headers">
		<?php if (apply_filters('woocommerce_show_page_title', true)) : ?>
			<h1 class="archive-name"><?php woocommerce_page_title(); ?></h1>
		<?php endif; ?>
	</div>
</section>
<section class="wrap shop-page">
	<div class="side-menu">
		<a id="filter-toggle" class="side-menu-toggle">
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
			</svg>
			<?php _e('Filters','sixstar'); ?>
		</a>
		<div class="side-menu-sort">
			<h4><?php _e('Sort by','sixstar'); ?></h4>
			<?php echo do_shortcode('[facetwp facet="sort_"]'); ?>
		</div>
		<div class="side-menu-filter">
			<div class="side-menu-filter-head">
				<h3><?php _e('Filters','sixstar'); ?></h3>
				<button class="filter-close" aria-label="Sluiten">✕</button>
			</div>
			<h4><?php _e('Products','sixstar'); ?></h4>
			<nav class="product-category-menu">
				<ul>
					<?php
					wp_list_categories([
						'taxonomy'     => 'product_cat',
						'hierarchical' => true,
						'title_li'     => '',
					]);
					?>
				</ul>
			</nav>
			<h4><?php _e('Brands','sixstar'); ?></h4>
			<?php echo do_shortcode('[facetwp facet="brand"]'); ?>
			<h4><?php _e('Price','sixstar'); ?></h4>
			<?php echo do_shortcode('[facetwp facet="price"]'); ?>
		</div>
	</div>
	<div class="shop-page-products">
		<!-- ARCHIVE PRODUCT -->
		<div class="products-container">
			<div class="kijker">
				<?php
				if (woocommerce_product_loop()) {

					/**
					 * Hook: woocommerce_before_shop_loop.
					 *
					 * @hooked woocommerce_output_all_notices - 10
					 * @hooked woocommerce_result_count - 20
					 * @hooked woocommerce_catalog_ordering - 30
					 */

					woocommerce_product_loop_start();

					if (wc_get_loop_prop('total')) {
						if (have_posts()) {
							while (have_posts()) {
								the_post();

								/**
								 * Hook: woocommerce_shop_loop.
								 */
								do_action('woocommerce_shop_loop');

								wc_get_template_part('content', 'product');
							}
						}
						else{
							echo esc_html('', 'woocommerce');
						}
					}

					woocommerce_product_loop_end();

					/**
					 * Hook: woocommerce_after_shop_loop.
					 *
					 * @hooked woocommerce_pagination - 10
					 */
					do_action('woocommerce_after_shop_loop');
				} else {
					/**
					 * Hook: woocommerce_no_products_found.
					 *
					 * @hooked wc_no_products_found - 10
					 */
					do_action('woocommerce_no_products_found');
				}

				/**
				 * Hook: woocommerce_after_main_content.
				 *
				 * @hooked woocommerce_output_content_wrapper_end - 10 (outputs closing divs for the content)
				 */
				do_action('woocommerce_after_main_content');

				?>
			</div>
		</div>
	</div>
</section>
<?php
get_footer('shop');
