<?php
define( 'THEME_VERSION', 1.0 );
define( 'THEME_NAME', 'themename' );

/*-----------------------------------------------------------------------------------*/
/*  Set the maximum allowed width for any content in the theme
/*-----------------------------------------------------------------------------------*/
if ( ! isset( $content_width ) ) $content_width = 900;

/*-----------------------------------------------------------------------------------*/
/* Add Rss feed support to Head section
/*-----------------------------------------------------------------------------------*/
add_theme_support( 'automatic-feed-links' );

/*-----------------------------------------------------------------------------------*/
/* Add post thumbnail/featured image support
/*-----------------------------------------------------------------------------------*/
add_theme_support( 'post-thumbnails' );

/*-----------------------------------------------------------------------------------*/
/* Register main menu for Wordpress use
/*-----------------------------------------------------------------------------------*/
register_nav_menus( 
	array(
		'primary'	=>	__( 'Primary Menu', THEME_NAME ),
		'secondary'	=>	__( 'Secondary Menu', THEME_NAME ),
		'footer'	=>	__( 'Footer Menu', THEME_NAME )
	)
);

/*-----------------------------------------------------------------------------------*/
/* Enqueue Styles and Scripts
/*-----------------------------------------------------------------------------------*/

function theme_scripts()  { 

	// get theme styles
	wp_enqueue_style('style.css', get_stylesheet_directory_uri() . '/dist/assets/css/app.css');
	
	// add theme scripts
	wp_enqueue_script( 'theme-js', get_template_directory_uri() . '/dist/assets/js/app.js', array(), THEME_VERSION, true );
  
}
add_action( 'wp_enqueue_scripts', 'theme_scripts' );

/*-----------------------------------------------------------------------------------*/
/* Register Post Types
/*-----------------------------------------------------------------------------------*/

function theme_admin_menu(){
	remove_menu_page( 'edit-comments.php' );	
}

add_action('admin_menu', 'theme_admin_menu');

/*-----------------------------------------------------------------------------------*/
/* ACF Functions
/*-----------------------------------------------------------------------------------*/

if( function_exists('acf_add_options_page') ) {
	acf_add_options_page();	
}

/*-----------------------------------------------------------------------------------*/
/* Custom Functions
/*-----------------------------------------------------------------------------------*/

?>