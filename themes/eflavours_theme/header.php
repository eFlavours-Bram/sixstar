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
	<header>
		<!-- header 1st section / top menu & language menu-->
		<div class="header-top hide-mobile">
			<div class="wrap">
				<div>
					<div class="header-top--menu">
						<?php wp_nav_menu(array('theme_location' => 'header-menu', 'menu_class' => 'top-menu', 'container' => false));  ?>
						<div class="social">
							<a href="<?php echo the_field('facebook', 'options'); ?>"><img src="<?php echo get_template_directory_uri(); ?>/dist/images/awesome-facebook-f.svg" alt="" /></a>
							<a href="<?php echo the_field('linkedin', 'options'); ?>"><img src="<?php echo get_template_directory_uri(); ?>/dist/images/awesome-linkedin-in.svg" alt="" /></a>
						</div>
					</div>
					<div class="header-top--langmenu">
						<p style="text-transform: uppercase;">
							<?php echo apply_filters('wpml_current_language', NULL); ?> <img src="<?php echo get_template_directory_uri(); ?>/dist/images/chevron-down.svg" alt="" />
						</p>
						<?php do_action('wpml_add_language_selector'); ?>
					</div>
				</div>
			</div>
		</div>
		<!-- header 2nd section / input and shopping bag-->
		<div class="header-mid hide-mobile">
			<div class="wrap">
				<div>
					<div class="logo-container">
						<a href="home.html" class="logo">
							<?php echo the_custom_logo() ?>
						</a>
					</div>
					<div class="input-container">
						<?php aws_get_search_form(true); ?>
					</div>
					<div class="shoppingbag-container">
						<?php if (in_array('woocommerce/woocommerce.php', apply_filters('active_plugins', get_option('active_plugins')))) {

							$count = WC()->cart->cart_contents_count; ?>
							<a class="cart-contents" href="<?php echo wc_get_cart_url() ?>" title="<?php _e('View your shopping cart'); ?>">
								<img src="<?php echo get_template_directory_uri(); ?>/dist/images/icon-winkelmand.svg" alt="#" />
								<?php if ($count > 0) { ?>
									<span class="item-count"><?php echo esc_html($count); ?></span>
								<?php
								}
								?></a>
						<?php } ?>
					</div>
				</div>
			</div>
		</div>
		<!-- header 3rd section / menu / MOBILE HEADER-->
		<div class="header-bottom">
			<div class="wrap">
				<div class="hide-desktop">
					<div class="logo-container">
						<a href="home.html" class="logo">
							<?php echo the_custom_logo() ?>
						</a>
					</div>
					<div class="shoppingbag-container">
						<?php if (in_array('woocommerce/woocommerce.php', apply_filters('active_plugins', get_option('active_plugins')))) {

							$count = WC()->cart->cart_contents_count; ?>
							<a class="cart-contents" href="<?php echo wc_get_cart_url() ?>" title="<?php _e('View your shopping cart'); ?>">
								<img src="<?php echo get_template_directory_uri(); ?>/dist/images/icon-winkelmand.svg" alt="#" />
								<?php if ($count > 0) { ?>
									<span class="item-count"><?php echo esc_html($count); ?></span>
								<?php
								}
								?></a>
						<?php } ?>
					</div>
					<!-- this is added -->
					<a href="#" id="search-icon-mobile">
						<img src="./images/Icon-search-black.svg" alt="" />
					</a>
					<!--  -->
					<!-- deleted -->
					<div class="burger">
						<div></div>
						<div></div>
						<div></div>
					</div>
					<!-- search bar in mobile -->
					<div id="searchbar-mobile" class="input-container">
						<!-- <input type="text" placeholder="Product naam" />
						<a href="#">
							<img src="./assets/icons/Icon-ionic-ios-search.svg" alt="" />
						</a> -->
						<?php aws_get_search_form(true); ?>
					</div>
					<!-- main menu, top menu, lang-menu, social icons -->
					<nav id="mobile-menu">
						<?php wp_nav_menu(array('theme_location' => 'menu-2', 'menu_class' => 'mobile-main-menu', 'container' => false));  ?>
						<?php wp_nav_menu(array('theme_location' => 'header-menu', 'menu_class' => 'mobile-top-menu', 'container' => false));  ?>
						<div class="mobile-bottom-cont">
							<div class="social">
								<a href="<?php echo the_field('facebook', 'options'); ?>"><img src="<?php echo get_template_directory_uri(); ?>/dist/images/Icon-f-wit.svg" alt="" /></a>
								<a href="<?php echo the_field('linkedin', 'options'); ?>"><img src="<?php echo get_template_directory_uri(); ?>/dist/images/Icon-in-wit.svg" alt="" /></a>
							</div>
							<div class="mobile-langmenu">
								<p style="text-transform: uppercase;">
									<?php echo apply_filters('wpml_current_language', NULL); ?> <img src="<?php echo get_template_directory_uri(); ?>/dist/images/icon-down-chevron.svg" alt="" />
								</p>
								<?php do_action('wpml_add_language_selector'); ?>
							</div>
						</div>
					</nav>
				</div>
				<nav id="main-menu" class="hide-mobile">
					<?php wp_nav_menu(array('theme_location' => 'menu-1', 'menu_class' => 'main-menu', 'container' => false));  ?>
					<a href="/product-category/nieuw/">
						<img src="<?php echo get_template_directory_uri(); ?>/dist/images/Icon-metro-gift.svg" alt="" />
						<span> Nieuw</span>
					</a>
				</nav>
			</div>
		</div>
	</header>
	<?php if (!is_front_page()) : ?>
		<div class="breadcrumbs wrap" typeof="BreadcrumbList" vocab="https://schema.org/">
			<?php if (function_exists('bcn_display')) {
				bcn_display();
			} ?>
		</div>
	<?php endif; ?>