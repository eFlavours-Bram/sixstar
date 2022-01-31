<?php

/**
 * The header for our theme
 *
 * This is the template that displays all of the <head> section and everything up until <div id="content">
 *
 * @link https://developer.wordpress.org/themes/basics/template-files/#template-partials
 *
 * @package eflavours_theme
 */

?>
<!doctype html>
<html <?php language_attributes(); ?>>

<head>
	<meta charset="<?php bloginfo('charset'); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">

	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
	<?php wp_body_open(); ?>
	<div id="top"></div>
	<header class="header">
		<!-- header 1st section / top menu & language menu-->
		<div class="header-top">
			<div class="wrap">
				<?php echo the_custom_logo(); ?>
				<div class="right">
					<div class="icon-cont">
						<div class="search-container">
							<?php aws_get_search_form(true); ?>
						</div>
						<a class="search-btn">
							<img src="<?php echo get_template_directory_uri(); ?>/dist/img/search-button.svg" alt="">
						</a>
					</div>
					<?php if (in_array('woocommerce/woocommerce.php', apply_filters('active_plugins', get_option('active_plugins')))) {

						$count = WC()->cart->cart_contents_count; ?>
						<a class="winkel-btn" href="<?php echo wc_get_cart_url() ?>" title="<?php _e('View your shopping cart'); ?>">
							<?php if($count > 0): ?>
							<span class="item-count"><?php echo esc_html($count);?></span>
							<?php endif; ?>
							<img src="<?php echo get_template_directory_uri(); ?>/dist/img/winkel-bag.svg" alt="#" />
						</a>
					<?php } ?>
					<?php wp_nav_menu(array('theme_location' => 'header-menu', 'menu_class' => 'header-top-menu hide-tot-tablet', 'container' => false));  ?>
					<div class="hamburger hide-vanaf-tablet">
						<span class="burger"></span>
						<span class="burger"></span>
						<span class="burger"></span>
						<span class="burger"></span>
					</div>
				</div>
				<nav id="mobile-menu">
					<?php wp_nav_menu(array('theme_location' => 'menu-2', 'menu_class' => 'mobile-menu', 'container' => false));  ?>
				</nav>
			</div>
		</div>
		<!-- header 2nd section / input and shopping bag-->
		<div class="header-mid hide-tot-tablet">
			<?php if (function_exists('ubermenu')) :
				ubermenu('main', array('theme_location' => 'menu-1'));
			else : ?>
				<div class="wrap">
					<nav class="main-menu-nav">
						<?php wp_nav_menu(array('theme_location' => 'menu-1', 'menu_class' => 'main-menu', 'container' => false));  ?>
					</nav>
				</div>
			<?php endif; ?>
		</div>
		<!-- header 3rd section / menu / MOBILE HEADER-->
		<?php if (get_field('show_banner', 'options')) : ?>
			<div class="mini-popup <?php if (($_COOKIE["mini_banner"])) : ?>close<?php endif; ?>">
				<div class="wrap">
					<div class="mini-popup-content">
						<p><?php echo get_field('banner_text', 'options'); ?></p>
						<?php $link = get_field('banner_link', 'options'); ?>
						<a href="<?php echo $link['url']; ?>" class="shop-now"><?php echo $link['title']; ?></a>
					</div>
					<a class="cross-img">
						<img src="<?php echo get_template_directory_uri(); ?>/dist/icons/cross.png" alt="" />
					</a>
				</div>
				<div class="texture">
					<img src="<?php echo get_template_directory_uri(); ?>/dist/img/textuur-bl.svg" alt="" />
				</div>
			<?php endif; ?>
	</header>