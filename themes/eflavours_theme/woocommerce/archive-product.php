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
	<div class="headers">
		<?php if (apply_filters('woocommerce_show_page_title', true)) : ?>
			<h3><?php woocommerce_page_title(); ?></h3>
		<?php endif; ?>
	</div>
	<?php $query = new WP_Query(array('post_type' => 'motorcycle', 'tax_query' => array(
		'relation' => 'AND',
		array(
			'taxonomy' => 'brands',
			'field' => 'slug',
			'terms' => 'bmw'
		),
		array(
			'taxonomy' => 'type',
			'field' => 'slug',
			'terms' => 'g-450-x'
		),
		array(
			'taxonomy' => 'bouwjaar',
			'field' => 'slug',
			'terms' => '2011'
		)
	), 'posts_per_page' => -1)); 
	if ( $query->have_posts() ) {
		while ( $query->have_posts() ) {
			$query->the_post();
			echo get_the_ID(). ', ';
		}
	}
	?>
</section>
<section class="wrap shop-page">
	<div class="side-menu">
		<?php
		if (is_product_category()) {
			global $wp_query;
			$cat = $wp_query->get_queried_object();
			if ($cat->parent != 0) {
				$topParentId = end(get_ancestors($cat->term_id, 'product_cat'));
				$topParent = get_term($topParentId, 'product_cat');
			} else {
				$topParent = $cat;
			}
		}
		?>

		<ul class="sidebar_menu">
			<li><b><a class="mb-menu <?php echo ($topParent->term_id == $cat->term_id) ? 'active' : '' ?>" href="<?php echo get_category_link($topParent->term_id); ?>"><?php echo $topParent->name; ?></a></b>
				<?php
				$children = get_terms(array(
					'orderby'  => 'name',
					'taxonomy' => 'product_cat',
					'parent'   => $topParent->term_id,
					'title_li' => '',
					'depth'    => 1,
					'echo'     => false,
				));
				echo '<ul class="sidebar_submenu">';
				foreach ($children as $child) {
					echo '<li ><a class="' . (($child->term_id === $cat->term_id) ? 'active' : '') . '" href="' . get_category_link($child->term_id) . '">' . $child->name . '</a>';
					if ($cat->parent == $child->term_id) {
						$sub_children = get_term_children($child->term_id, 'product_cat');
						echo '<ul class="sidebar_sub_submenu">';
						foreach ($sub_children as $subChildID) {
							$subChild = get_term_by('id', $subChildID, 'product_cat');
							echo '<li ><a class="' . (($subChild->term_id === $cat->term_id) ? 'active' : '') . '" href="' . get_category_link($subChildID) . '">' . $subChild->name . '</a></li>';
						}
						echo '</ul>';
					} elseif ($cat->term_id == $child->term_id) {
						$sub_children = get_term_children($child->term_id, 'product_cat');
						echo '<ul class="sidebar_sub_submenu">';
						foreach ($sub_children as $subChildID) {
							$subChild = get_term_by('id', $subChildID, 'product_cat');
							echo '<li><a href="' . get_category_link($subChildID) . '">' . $subChild->name . '</a></li>';
						}
						echo '</ul>';
					}
				}

				?>
		</ul>
		</li>
		</ul>

	</div>
	<div class="shop-page-products">
		<div class="filters">
		<?php 
		global $wp;
		$url = home_url($wp->request);
		if ( strpos($url, '/parts')  == false ): ?>
			<?php $filter_hook = get_category_filter(get_queried_object_id());
			if ($filter_hook) {
				do_action($filter_hook);
			} else {
				do_action('filter_default');
			}
			?>
		<?php else: ?>
			<div class="filter-parts">
				<div class="filter-brands">
					<select name="brands" id="brands">
						<option value="">All brands</option>
						<?php $brands = get_terms(array(
								'orderby'  => 'name',
								'taxonomy' => 'brands',
								'hide_empty' => true,
						)); 
						foreach($brands as $brand):
						?>
						<option value="<?php echo $brand->slug ?>"><?php echo $brand->name ?></option>
						<?php endforeach; ?>
					</select>
				</div>
				<div class="filter-types" id="types">
				</div>
				<div class="filter-years" id="years">
				</div>
			</div>
		<?php endif; ?>
		</div>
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
						while (have_posts()) {
							the_post();

							/**
							 * Hook: woocommerce_shop_loop.
							 */
							do_action('woocommerce_shop_loop');

							wc_get_template_part('content', 'product');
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
