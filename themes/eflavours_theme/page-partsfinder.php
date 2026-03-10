<?php /* Template Name: Partsfinder */ ?>
<?php get_header('shop');?>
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
			<h3><?php _e('Partsfinder', 'sixstar'); ?></h3>
		<?php endif; ?>
	</div>
</section>
<section class="wrap shop-page">
	<?php get_template_part('content','partsfinder'); ?>
</section>
<?php get_footer('shop'); ?>