<!doctype html>
<html class="no-js" <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta http-equiv="x-ua-compatible" content="ie=edge">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>
		<?php bloginfo('name'); ?> | 
		<?php is_front_page() ? bloginfo('description') : wp_title(''); ?>
	</title>
	<?php wp_head(); ?>
</head>
<header>
	<a href="<?php echo esc_url( home_url( '/' ) ); ?>" title="<?php echo esc_attr( get_bloginfo( 'name', 'display' ) ); ?>" rel="home" id="header-main-logo">
		<?php //LOGO ?>
	</a>
	<nav>
		<?php wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false ) );  ?>		
	</nav>
</header>