<?php
/**
 * eflavours_theme functions and definitions
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package eflavours_theme
 */

if ( ! defined( '_S_VERSION' ) ) {
	// Replace the version number of the theme on each release.
	define( '_S_VERSION', '1.0.0' );
}

if ( ! function_exists( 'eflavours_theme_setup' ) ) :
	/**
	 * Sets up theme defaults and registers support for various WordPress features.
	 *
	 * Note that this function is hooked into the after_setup_theme hook, which
	 * runs before the init hook. The init hook is too late for some features, such
	 * as indicating support for post thumbnails.
	 */
	function eflavours_theme_setup() {
		/*
		 * Make theme available for translation.
		 * Translations can be filed in the /languages/ directory.
		 * If you're building a theme based on eflavours_theme, use a find and replace
		 * to change 'eflavours_theme' to the name of your theme in all the template files.
		 */
		load_theme_textdomain( 'eflavours_theme', get_template_directory() . '/languages' );

		// Add default posts and comments RSS feed links to head.
		add_theme_support( 'automatic-feed-links' );

		/*
		 * Let WordPress manage the document title.
		 * By adding theme support, we declare that this theme does not use a
		 * hard-coded <title> tag in the document head, and expect WordPress to
		 * provide it for us.
		 */
		add_theme_support( 'title-tag' );

		/*
		 * Enable support for Post Thumbnails on posts and pages.
		 *
		 * @link https://developer.wordpress.org/themes/functionality/featured-images-post-thumbnails/
		 */
		add_theme_support( 'post-thumbnails' );

		// This theme uses wp_nav_menu() in one location.
		register_nav_menus(
			array(
				'menu-1' => esc_html__( 'Primary', 'eflavours_theme' ),
				'menu-2' => esc_html__( 'Mobile Primary', 'eflavours_theme' ),
				'header-menu' => esc_html__( 'Header', 'eflavours_theme' ),
				'sidebar' => esc_html__( 'Sidebar', 'eflavours_theme' ),
				'footer' => esc_html__( 'Footer', 'eflavours_theme' ),
				'voorwaarden' => esc_html__( 'conditions', 'eflavours_theme' ),
			)
		);

		/*
		 * Switch default core markup for search form, comment form, and comments
		 * to output valid HTML5.
		 */
		add_theme_support(
			'html5',
			array(
				'search-form',
				'comment-form',
				'comment-list',
				'gallery',
				'caption',
				'style',
				'script',
			)
		);

		// Set up the WordPress core custom background feature.
		add_theme_support(
			'custom-background',
			apply_filters(
				'eflavours_theme_custom_background_args',
				array(
					'default-color' => 'ffffff',
					'default-image' => '',
				)
			)
		);

		// Add theme support for selective refresh for widgets.
		add_theme_support( 'customize-selective-refresh-widgets' );

		/**
		 * Add support for core custom logo.
		 *
		 * @link https://codex.wordpress.org/Theme_Logo
		 */
		add_theme_support(
			'custom-logo',
			array(
				'height'      => 250,
				'width'       => 250,
				'flex-width'  => true,
				'flex-height' => true,
			)
		);
		function _themename_admin_menu(){

			remove_menu_page( 'edit.php' );                   //Posts
			remove_menu_page( 'edit-comments.php' );          //Comments			 
		  }
		add_action('admin_menu', '_themename_admin_menu');

	}
endif;
add_action( 'after_setup_theme', 'eflavours_theme_setup' );

/**
 * Set the content width in pixels, based on the theme's design and stylesheet.
 *
 * Priority 0 to make it available to lower priority callbacks.
 *
 * @global int $content_width
 */
function eflavours_theme_content_width() {
	$GLOBALS['content_width'] = apply_filters( 'eflavours_theme_content_width', 640 );
}
add_action( 'after_setup_theme', 'eflavours_theme_content_width', 0 );

/**
 * Register widget area.
 *
 * @link https://developer.wordpress.org/themes/functionality/sidebars/#registering-a-sidebar
 */
function eflavours_theme_widgets_init() {
	register_sidebar(
		array(
			'name'          => esc_html__( 'Sidebar', 'eflavours_theme' ),
			'id'            => 'sidebar-1',
			'description'   => esc_html__( 'Add widgets here.', 'eflavours_theme' ),
			'before_widget' => '<section id="%1$s" class="widget %2$s">',
			'after_widget'  => '</section>',
			'before_title'  => '<h2 class="widget-title">',
			'after_title'   => '</h2>',
		)
	);
}
add_action( 'widgets_init', 'eflavours_theme_widgets_init' );

/**
 * Enqueue scripts and styles.
 */
function eflavours_theme_scripts() {
	wp_enqueue_style( '_themename-stylesheet', get_template_directory_uri() . '/dist/css/app.css', array(), '1.0.0', 'all' );

	wp_register_script( '_themename-scripts', get_template_directory_uri() . '/dist/js/app.js', array("jquery"), '1.0.0', true);
	wp_enqueue_script( '_themename-scripts' );  
}
add_action( 'wp_enqueue_scripts', 'eflavours_theme_scripts' );

//Post-types and taxonomies
function post_types_init(){
	//Post types
	$labels = array(
        'name'               => __( 'Reviews', 'eflavours_theme' ),
        'singular_name'      => __( 'Review', 'eflavours_theme' ),
        'menu_name'          => __( 'Reviews', 'eflavours_theme' ),
        'name_admin_bar'     => __( 'Reviews', 'eflavours_theme' ),
        'add_new'            => __( 'Nieuw Review', 'eflavours_theme' ),
        'add_new_item'       => __( 'Nieuw Review toevoegen', 'eflavours_theme' ),
        'new_item'           => __( 'Nieuw Review', 'eflavours_theme' ),
        'edit_item'          => __( 'Review bewerken', 'eflavours_theme' ),
        'view_item'          => __( 'Review bekijken', 'eflavours_theme' ),
        'all_items'          => __( 'Alle Reviews', 'eflavours_theme' ),
        'search_items'       => __( 'Review zoeken', 'eflavours_theme' ),
        'parent_item_colon'  => __( 'Hoofd Review', 'eflavours_theme' ),
        'not_found'          => __( 'Geen Reviews gevonden.', 'eflavours_theme' ),
        'not_found_in_trash' => __( 'Geen Reviews gevonden in de prullenmand.', 'eflavours_theme' )
    );
    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array('slug' => 'review', 'with_front' => false),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 21,
		'menu_icon'			 => 'dashicons-star-filled',		
        'supports'           => array('title')
    );
	register_post_type( 'reviews', $args );

	$labels = array(
        'name'               => __( 'Brands', 'eflavours_theme' ),
        'singular_name'      => __( 'Brand', 'eflavours_theme' ),
        'menu_name'          => __( 'Brands', 'eflavours_theme' ),
        'name_admin_bar'     => __( 'Brands', 'eflavours_theme' ),
        'add_new'            => __( 'Nieuwe Brand', 'eflavours_theme' ),
        'add_new_item'       => __( 'Nieuwe Brand toevoegen', 'eflavours_theme' ),
        'new_item'           => __( 'Nieuwe Brand', 'eflavours_theme' ),
        'edit_item'          => __( 'Brand bewerken', 'eflavours_theme' ),
        'view_item'          => __( 'Brand bekijken', 'eflavours_theme' ),
        'all_items'          => __( 'Alle Brands', 'eflavours_theme' ),
        'search_items'       => __( 'Brand zoeken', 'eflavours_theme' ),
        'parent_item_colon'  => __( 'Hoofd Brand', 'eflavours_theme' ),
        'not_found'          => __( 'Geen Brands gevonden.', 'eflavours_theme' ),
        'not_found_in_trash' => __( 'Geen Brands gevonden in de prullenmand.', 'eflavours_theme' )
    );
    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array('slug' => 'brand', 'with_front' => false),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 21,
		'menu_icon'			 => 'dashicons-networking',		
        'supports'           => array('title')
    );
	register_post_type( 'brands', $args );

	//Taxonomies
}
add_action('init', 'post_types_init', 0);

//add shortcodes to menu
add_filter('wp_nav_menu_items', 'do_shortcode');

//Add custom shortcode
function presentImage_function() {
	return '<img src="'.get_template_directory_uri().'/dist/images/Icon-gift-wit.svg"
    alt="arrow right" width="24" height="24" />';
}

add_shortcode('presentImage', 'presentImage_function');

function arrowDown_function() {
	return '<img src="'.get_template_directory_uri().'/dist/images/icon-down-chevron.svg"
    alt="arrow right" width="24" height="24" />';
}

add_shortcode('arrowDown', 'arrowDown_function');

//active state menu class
add_filter('nav_menu_css_class' , 'special_nav_class' , 10 , 2);

function special_nav_class ($classes, $item) {
  if (in_array('current-menu-item', $classes) ){
    $classes[] = 'active ';
  }
  return $classes;
}

add_theme_support('woocommerce');

add_filter( 'woocommerce_enqueue_styles', '__return_false' );

function woocommerce_quantity_input($data = null) {
	global $product;
	if (!$data) {
	$defaults = array(
	'input_name'   => 'quantity',
	'input_value'   => '1',
	'max_value'     => apply_filters( 'woocommerce_quantity_input_max', '', $product ),
	'min_value'     => apply_filters( 'woocommerce_quantity_input_min', '', $product ),
	'step'         => apply_filters( 'woocommerce_quantity_input_step', '1', $product ),
	);
	} else {
	$defaults = array(
	'input_name'   => $data['input_name'],
	'input_value'   => $data['input_value'],
	'step'         => apply_filters( 'cw_woocommerce_quantity_input_step', '1', $product ),
	'max_value'     => apply_filters( 'cw_woocommerce_quantity_input_max', '', $product ),
	'min_value'     => apply_filters( 'cw_woocommerce_quantity_input_min', '', $product ),
	);
	}
	if ( ! empty( $defaults['min_value'] ) )
	$min = $defaults['min_value'];
	else $min = 1;
	if ( ! empty( $defaults['max_value'] ) )
	$max = $defaults['max_value'];
	else $max = 15;
	if ( ! empty( $defaults['step'] ) )
	$step = $defaults['step'];
	else $step = 1;
	$options = '';
	for ( $count = $min; $count <= $max; $count = $count+$step ) {
	$selected = $count === $defaults['input_value'] ? ' selected' : '';
	$options .= '<option value="' . $count . '"'.$selected.'>' . $count . '</option>';
	}
	echo '<div class="selectie"><select name="' . esc_attr( $defaults['input_name'] ) . '" title="' . _x( 'Qty', 'Product Description', 'woocommerce' ) . '">' . $options . '</select></div>';
	}

	if (function_exists('acf_add_options_page')) {
		acf_add_options_page();
	}

	