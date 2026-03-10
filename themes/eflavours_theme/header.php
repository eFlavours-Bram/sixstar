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
    <meta name="google-site-verification" content="G4sUz2bY9TJXdMTAP_-NDMItZNknhcvsOR5CHIDYycY" />
	<meta charset="<?php bloginfo('charset'); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">

	<?php wp_head(); ?>
	<!-- Google Tag Manager -->
	<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
	new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
	j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
	'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
	})(window,document,'script','dataLayer','GTM-TDCMCQ6');</script>
	<!-- End Google Tag Manager -->	
</head>

<body <?php body_class(); ?>>
	<!-- Google Tag Manager (noscript) -->
	<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TDCMCQ6"
	height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
	<!-- End Google Tag Manager (noscript) -->
	<?php wp_body_open(); ?>
	<div id="top"></div>
	<header class="header">
		<div class="header-top">
			<div class="wrap">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="logo-cont" rel="home" aria-current="page">
					<img src="<?php echo esc_url( get_template_directory_uri() . '/dist/img/sixstar.svg' ); ?>" alt="Sixstar Racing" class="custom-logo" decoding="async">
				</a>
				<div class="right">
					<div class="right-top">
<?php wp_nav_menu(array('theme_location' => 'header-menu', 'menu_class' => 'header-top-menu hide-tot-tablet', 'container' => false));  ?>
					</div>
					<div class="right-bottom">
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
						
						<div class="hamburger hide-vanaf-tablet">
							<span class="burger"></span>
							<span class="burger"></span>
							<span class="burger"></span>
							<span class="burger"></span>
						</div>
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
			<div class="mini-popup <?php if ((isset($_COOKIE["mini_banner"]) && $_COOKIE["mini_banner"])) : ?>close<?php endif; ?>">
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
					<img src="<?php echo get_template_directory_uri(); ?>/dist/img/smudge.svg" alt="" />
				</div>
			<?php endif; ?>
	</header>