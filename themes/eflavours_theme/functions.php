<?php

/**
 * eflavours_theme functions and definitions
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package eflavours_theme
 */

if (!defined('_S_VERSION')) {
	// Replace the version number of the theme on each release.
	define('_S_VERSION', '1.0.0');
}

if (!function_exists('eflavours_theme_setup')) :
	/**
	 * Sets up theme defaults and registers support for various WordPress features.
	 *
	 * Note that this function is hooked into the after_setup_theme hook, which
	 * runs before the init hook. The init hook is too late for some features, such
	 * as indicating support for post thumbnails.
	 */
	function eflavours_theme_setup()
	{
		/*
		 * Make theme available for translation.
		 * Translations can be filed in the /languages/ directory.
		 * If you're building a theme based on eflavours_theme, use a find and replace
		 * to change 'eflavours_theme' to the name of your theme in all the template files.
		 */
		load_theme_textdomain('eflavours_theme', get_template_directory() . '/languages');

		// Add default posts and comments RSS feed links to head.
		add_theme_support('automatic-feed-links');

		/*
		 * Let WordPress manage the document title.
		 * By adding theme support, we declare that this theme does not use a
		 * hard-coded <title> tag in the document head, and expect WordPress to
		 * provide it for us.
		 */
		add_theme_support('title-tag');

		/*
		 * Enable support for Post Thumbnails on posts and pages.
		 *
		 * @link https://developer.wordpress.org/themes/functionality/featured-images-post-thumbnails/
		 */
		add_theme_support('post-thumbnails');

		// This theme uses wp_nav_menu() in one location.
		register_nav_menus(
			array(
				'menu-1' => esc_html__('Primary', 'eflavours_theme'),
				'menu-2' => esc_html__('Mobile Primary', 'eflavours_theme'),
				'header-menu' => esc_html__('Header', 'eflavours_theme'),
				'voorwaarden' => esc_html__('conditions', 'eflavours_theme'),
				'sidebar' => esc_html__('sidebar', 'eflavours_theme'),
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
		add_theme_support('customize-selective-refresh-widgets');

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
		function _themename_admin_menu()
		{

			remove_menu_page('edit.php');                   //Posts
			remove_menu_page('edit-comments.php');          //Comments			 
		}
		add_action('admin_menu', '_themename_admin_menu');
	}
endif;
add_action('after_setup_theme', 'eflavours_theme_setup');

/**
 * Set the content width in pixels, based on the theme's design and stylesheet.
 *
 * Priority 0 to make it available to lower priority callbacks.
 *
 * @global int $content_width
 */
function eflavours_theme_content_width()
{
	$GLOBALS['content_width'] = apply_filters('eflavours_theme_content_width', 640);
}
add_action('after_setup_theme', 'eflavours_theme_content_width', 0);


/**
 * Enqueue scripts and styles.
 */
function eflavours_theme_scripts()
{
	wp_enqueue_style('_themename-stylesheet', get_template_directory_uri() . '/dist/css/app.css', array(), '1.0.0', 'all');

	wp_register_script('_themename-scripts', get_template_directory_uri() . '/dist/js/app.js', array("jquery"), '1.0.0', true);
	wp_enqueue_script('_themename-scripts');
}
add_action('wp_enqueue_scripts', 'eflavours_theme_scripts');


//active state menu class
add_filter('nav_menu_css_class', 'special_nav_class', 10, 2);

function special_nav_class($classes, $item)
{
	if (in_array('current-menu-item', $classes)) {
		$classes[] = 'active ';
	}
	return $classes;
}

//logo class

add_filter('get_custom_logo', 'change_logo_class');


function change_logo_class($html)
{

	$html = str_replace('custom-logo-link', 'logo-cont', $html);

	return $html;
}

add_filter('woocommerce_subcategory_count_html', '__return_null');

//custom shortcodes
function hours_func($atts)
{
	return get_field('opening_hours', 'options');
}
add_shortcode('hours', 'hours_func');

function adres_func($atts)
{
	return get_field('adres', 'options') . '</br><a href="mailto:' . get_field('mail', 'options') . '">' . get_field('mail', 'options') . '</a></br><a href="tel:' . get_field('mobile', 'options') . '">' . get_field('mobile', 'options') . '</a>';
}
add_shortcode('address', 'adres_func');

function socials_func($atts)
{
	return '<div class="social"><a href="' . get_field('facebook', 'options') . ' " target="_blank" rel="noopener"><img src="' . get_template_directory_uri() . '/dist/icons/iconmonstr-facebook-1.svg" alt="" /></a>
	<a href="' . get_field('instagram', 'options') . '" target="_blank" rel="noopener"><img src="' . get_template_directory_uri() . '/dist/icons/iconmonstr-instagram-11.svg" alt="" /></a></div>';
}
add_shortcode('socials', 'socials_func');

// custom taxonomy
function taxonomy_function()
{
	$labels = array(
		'name'                       => 'Collections',
		'singular_name'              => 'Collection',
		'menu_name'                  => 'Collections',
		'all_items'                  => 'All Collections',
		'parent_item'                => 'Parent Collection',
		'parent_item_colon'          => 'Parent Collection:',
		'new_item_name'              => 'New Collection Name',
		'add_new_item'               => 'Add New Collection',
		'edit_item'                  => 'Edit Collection',
		'update_item'                => 'Update Collection',
		'separate_items_with_commas' => 'Separate Collection with commas',
		'search_items'               => 'Search Collections',
		'add_or_remove_items'        => 'Add or remove Collections',
		'choose_from_most_used'      => 'Choose from the most used Collections',
	);
	$args = array(
		'labels'                     => $labels,
		'hierarchical'               => true,
		'public'                     => true,
		'show_ui'                    => true,
		'show_admin_column'          => true,
		'show_in_nav_menus'          => true,
		'show_tagcloud'              => true,
	);
	register_taxonomy('collection', 'product', $args);

	$labels = array(
		'name'                       => 'Brands',
		'singular_name'              => 'Brand',
		'menu_name'                  => 'Brands',
		'all_items'                  => 'All Brands',
		'parent_item'                => 'Parent Brand',
		'parent_item_colon'          => 'Parent Brand:',
		'new_item_name'              => 'New Brand Name',
		'add_new_item'               => 'Add New Brand',
		'edit_item'                  => 'Edit Brand',
		'update_item'                => 'Update Brand',
		'separate_items_with_commas' => 'Separate Brand with commas',
		'search_items'               => 'Search Brands',
		'add_or_remove_items'        => 'Add or remove Brands',
		'choose_from_most_used'      => 'Choose from the most used Brands',
	);
	$args = array(
		'labels'                     => $labels,
		'hierarchical'               => true,
		'public'                     => true,
		'show_ui'                    => true,
		'show_admin_column'          => true,
		'show_in_nav_menus'          => true,
		'show_tagcloud'              => true,
	);
	register_taxonomy('brands', 'product', $args);

	$labels = array(
		'name'                       => 'Types',
		'singular_name'              => 'Type',
		'menu_name'                  => 'Types',
		'all_items'                  => 'All Types',
		'parent_item'                => 'Parent Type',
		'parent_item_colon'          => 'Parent Type:',
		'new_item_name'              => 'New Type Name',
		'add_new_item'               => 'Add New Type',
		'edit_item'                  => 'Edit Type',
		'update_item'                => 'Update Type',
		'separate_items_with_commas' => 'Separate Type with commas',
		'search_items'               => 'Search Types',
		'add_or_remove_items'        => 'Add or remove Types',
		'choose_from_most_used'      => 'Choose from the most used Types',
	);
	$args = array(
		'labels'                     => $labels,
		'hierarchical'               => true,
		'public'                     => true,
		'show_ui'                    => true,
		'show_admin_column'          => true,
		'show_in_nav_menus'          => true,
		'show_tagcloud'              => true,
	);
	register_taxonomy('type', 'product', $args);

	$labels = array(
		'name'                       => 'Construction Years',
		'singular_name'              => 'Construction Year',
		'menu_name'                  => 'Construction Years',
		'all_items'                  => 'All Construction Years',
		'parent_item'                => 'Parent Construction Year',
		'parent_item_colon'          => 'Parent Construction Year:',
		'new_item_name'              => 'New Construction Year Name',
		'add_new_item'               => 'Add New Construction Year',
		'edit_item'                  => 'Edit Construction Year',
		'update_item'                => 'Update Construction Year',
		'separate_items_with_commas' => 'Separate Construction Year with commas',
		'search_items'               => 'Search Construction Years',
		'add_or_remove_items'        => 'Add or remove Construction Year',
		'choose_from_most_used'      => 'Choose from the most used Construction Year',
	);
	$args = array(
		'labels'                     => $labels,
		'hierarchical'               => true,
		'public'                     => true,
		'show_ui'                    => true,
		'show_admin_column'          => true,
		'show_in_nav_menus'          => true,
		'show_tagcloud'              => true,
	);
	register_taxonomy('bouwjaar', 'product', $args);

    $labels = array(
        'name'                  => 'Motorcycles',
        'singular_name'         => 'Motorcycle',
        'menu_name'             => 'Motorcycles',
        'name_admin_bar'        => 'Motorcycle',
        'add_new'               => 'Add New',
        'add_new_item'          => 'Add New Motorcycle',
        'new_item'              => 'New Motorcycle',
        'edit_item'             => 'Edit Motorcycle',
        'view_item'             => 'View Motorcycle',
        'all_items'             => 'All Motorcycles',
        'search_items'          => 'Search Motorcycles',
        'parent_item_colon'     => 'Parent Motorcycles:',
        'not_found'             => 'No Motorcycles found.',
        'not_found_in_trash'    => 'No Motorcycles found in Trash.',
        'featured_image'        => 'Motorcycle Cover Image',
        'set_featured_image'    => 'Set cover image',
        'remove_featured_image' => 'Remove cover image',
        'use_featured_image'    => 'Use as cover image',
        'archives'              => 'Motorcycle archives',
        'insert_into_item'      => 'Insert into Motorcycle',
        'uploaded_to_this_item' => 'Uploaded to this Motorcycle',
        'filter_items_list'     => 'Filter Motorcycles list',
        'items_list_navigation' => 'Motorcycles list navigation',
        'items_list'            => 'Motorcycles list',
    );     
    $args = array(
        'labels'             => $labels,
        'description'        => 'Motorcycle custom post type.',
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'motorcycles' ),
        'capability_type'    => 'post',
        'has_archive'        => true,
        'hierarchical'       => false,
        'menu_position'      => 20,
        'supports'           => array( 'title', 'editor', 'author', 'thumbnail' ),
        'taxonomies'         => array( 'category', 'post_tag' ),
        'show_in_rest'       => true,
		'menu_icon'			 => 'dashicons-superhero'
    );
      
    register_post_type( 'motorcycle', $args );	
}
add_action('init', 'taxonomy_function', 0);

add_theme_support('woocommerce');

add_filter('woocommerce_enqueue_styles', '__return_false');

function woocommerce_quantity_input($data = null)
{
	global $product;
	if (!$data) {
		$defaults = array(
			'input_name'   => 'quantity',
			'input_value'   => '1',
			'max_value'     => apply_filters('woocommerce_quantity_input_max', '', $product),
			'min_value'     => apply_filters('woocommerce_quantity_input_min', '', $product),
			'step'         => apply_filters('woocommerce_quantity_input_step', '1', $product),
		);
	} else {
		$defaults = array(
			'input_name'   => $data['input_name'],
			'input_value'   => $data['input_value'],
			'step'         => apply_filters('cw_woocommerce_quantity_input_step', '1', $product),
			'max_value'     => apply_filters('cw_woocommerce_quantity_input_max', '', $product),
			'min_value'     => apply_filters('cw_woocommerce_quantity_input_min', '', $product),
		);
	}
	if (!empty($defaults['min_value']))
		$min = $defaults['min_value'];
	else $min = 1;
	if (!empty($defaults['max_value']))
		$max = $defaults['max_value'];
	else $max = 15;
	if (!empty($defaults['step']))
		$step = $defaults['step'];
	else $step = 1;
	$options = '';
	for ($count = $min; $count <= $max; $count = $count + $step) {
		$selected = $count === $defaults['input_value'] ? ' selected' : '';
		$options .= '<option value="' . $count . '"' . $selected . '>' . $count . '</option>';
	}
	echo '<div class="selectie"><select name="' . esc_attr($defaults['input_name']) . '" title="' . _x('Qty', 'Product Description', 'woocommerce') . '">' . $options . '</select></div>';
}

if (function_exists('acf_add_options_page')) {
	acf_add_options_page();
}

function get_category_filter($catid)
{
	$filterhook = "";
	$filterhook = get_field('product_cat_filter_hook', 'product_cat_' . $catid);
	if (!$filterhook) {
		$cat_parent_id = 0;
		while ($catid != null & $catid != 0) {
			$current_term = get_term($catid);
			$catid = $current_term->parent;
			if ($catid != null & $catid != 0) {
				$cat_parent_id = $catid;
			} else; {
				$cat_parent_id = $current_term->term_id;
			}
		}
		$filterhook = get_field('product_cat_filter_hook', 'product_cat_' . $cat_parent_id);
	}
	return $filterhook;
}

// Woocommerce CUSTOM cart
// Remove cross-sells at cart
// remove_action('woocommerce_cart_collaterals', 'woocommerce_cross_sell_display');
