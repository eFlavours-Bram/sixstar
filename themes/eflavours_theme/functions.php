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
	wp_localize_script('_themename-scripts', 'ajax_object', array('ajax_url' => admin_url('admin-ajax.php')));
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
	register_taxonomy('brands', array('product','motorcycle'), $args);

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
	register_taxonomy('type', 'motorcycle', $args);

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
	register_taxonomy('bouwjaar', 'motorcycle', $args);

	$labels = array(
		'name'                       => 'Motorcycles',
		'singular_name'              => 'Motorcycle',
		'menu_name'                  => 'Motorcycles',
		'all_items'                  => 'All Motorcycles',
		'parent_item'                => 'Parent Motorcycle',
		'parent_item_colon'          => 'Parent Motorcycle:',
		'new_item_name'              => 'New Motorcycle Name',
		'add_new_item'               => 'Add New Motorcycle',
		'edit_item'                  => 'Edit Motorcycle',
		'update_item'                => 'Update Motorcycle',
		'separate_items_with_commas' => 'Separate Motorcycle with commas',
		'search_items'               => 'Search Motorcycles',
		'add_or_remove_items'        => 'Add or remove Motorcycle',
		'choose_from_most_used'      => 'Choose from the most used Motorcycle',
	);
	$args = array(
		'labels'                     => $labels,
		'hierarchical'               => true,
		'public'                     => true,
		'show_ui'                    => true,
		'show_admin_column'          => true,
		'show_in_nav_menus'          => true,
		'show_tagcloud'              => true,
		'rewrite'            		 => array( 'slug' => 'partsfinder' ),
	);
	register_taxonomy('partsfinder', 'product', $args);	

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
        'capability_type'    => 'page',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 20,
        'supports'           => array( 'title', 'thumbnail' ),
        'show_in_rest'       => false,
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

function filter_terms_by_cpt($taxonomy, $post_types=array() ){
    global $wpdb;

    $post_types=(array) $post_types;
    $key = 'wpse_terms'.md5($taxonomy.serialize($post_types));
    $results = wp_cache_get($key);

    if ( false === $results ) {
       $where =" WHERE 1=1";
       if( !empty($post_types) ){
            $post_types_str = implode(',',$post_types);
            $where.= $wpdb->prepare(" AND p.post_type IN(%s)", $post_types_str);
       }

       $where .= $wpdb->prepare(" AND tt.taxonomy = %s",$taxonomy);

       $query = "
          SELECT t.*, COUNT(*) 
          FROM $wpdb->terms AS t 
          INNER JOIN $wpdb->term_taxonomy AS tt ON t.term_id = tt.term_id 
          INNER JOIN $wpdb->term_relationships AS r ON r.term_taxonomy_id = tt.term_taxonomy_id 
          INNER JOIN $wpdb->posts AS p ON p.ID = r.object_id 
          $where
          GROUP BY t.term_id";

       $results = $wpdb->get_results( $query );
       wp_cache_set( $key, $results );
    }        

    return $results;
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


//Part finder filter
add_action("wp_ajax_nopriv_filter_parts_brands", "filter_parts_brands");
add_action("wp_ajax_filter_parts_brands", "filter_parts_brands");

function filter_parts_brands()
{
	$brands = $_POST['brands'];
	$types = $_POST['types'];
	$years = $_POST['years'];
	$type_array = '';
	$year_array = '';
	if ($types != "" ) {
		$type_array = array(
			'taxonomy' => 'type',
			'field' => 'slug',
			'terms' => $types
		);
	}
	if ($years != "" ) {
		$year_array = array(
			'taxonomy' => 'type',
			'field' => 'slug',
			'terms' => $years
		);
	}
	$response['types'] = [];
	$query = new WP_Query(array('post_type' => 'motorcycle', 'tax_query' => array(
		'relation' => 'AND',
		array(
			'taxonomy' => 'brands',
			'field' => 'slug',
			'terms' => $brands
		),
		$type_array,
		$year_array
		
	), 'posts_per_page' => -1, 'orderby'  => 'name', 'order' => 'asc'));
	if ( $query->have_posts() ) {
		while ( $query->have_posts() ) {
			$query->the_post();
			$terms = wp_get_post_terms(get_the_ID(), 'type');
			foreach ($terms as $term) {
				$term_slug = $term->slug;
				if (!in_array($term_slug, $response['types'])) {
					$response['types'][$term->slug] = $term->name;
				}	
			}
		}
	}
	$response = json_encode($response);
	//filter_parts($brands, $types, $years);
	echo $response;
	//var_dump($response['types']);
	exit;
}

add_action("wp_ajax_nopriv_filter_parts_types", "filter_parts_types");
add_action("wp_ajax_filter_parts_types", "filter_parts_types");

function filter_parts_types()
{
	$brands = $_POST['brands'];
	$types = $_POST['types'];
	$years = $_POST['years'];
	$year_array = '';
	if ($years != "" ) {
		$year_array = array(
			'taxonomy' => 'type',
			'field' => 'slug',
			'terms' => $years
		);
	}
	$response['years'] = [];
	$query = new WP_Query(array('post_type' => 'motorcycle', 'tax_query' => array(
		'relation' => 'AND',
		array(
			'taxonomy' => 'brands',
			'field' => 'slug',
			'terms' => $brands
		),
		array(
			'taxonomy' => 'type',
			'field' => 'slug',
			'terms' => $types
		),
		$year_array
		
	), 'posts_per_page' => -1, 'orderby'  => 'name'));
	if ( $query->have_posts() ) {
		while ( $query->have_posts() ) {
			$query->the_post();
			$terms = wp_get_post_terms(get_the_ID(), 'bouwjaar');
			foreach ($terms as $term) {
				$term_slug = $term->slug;
				if (!in_array($term_slug, $response['years'])) {
					$response['years'][$term->slug] = $term->name;
				}	
			}
		}
	}
	$response = json_encode($response);
	//filter_parts($brands, $types, $years);
	echo $response;
	//var_dump($response['years']);
	exit;
}

add_action("wp_ajax_nopriv_filter_parts_years", "filter_parts_years");
add_action("wp_ajax_filter_parts_years", "filter_parts_years");

function filter_parts_years()
{
	$brands = $_POST['brands'];
	$types = $_POST['types'];
	$years = $_POST['years'];

	filter_parts($brands, $types, $years);
	wp_die();
}

function filter_parts($brands, $types, $years)
{
	$type_array = $year_array = array();
	$motorcycle = 0;
	if ($types != "" ) {
		$type_array = array(
			'taxonomy' => 'type',
			'field' => 'slug',
			'terms' => $types
		);
	}
	if ($years != "" ) {
		$year_array = array(
			'taxonomy' => 'bouwjaar',
			'field' => 'slug',
			'terms' => $years
		);
	}
	$query = new WP_Query(array('post_type' => 'motorcycle', 'tax_query' => array(
		'relation' => 'AND',
		array(
			'taxonomy' => 'brands',
			'field' => 'slug',
			'terms' => $brands
		),
		$type_array,
		$year_array
	), 'posts_per_page' => -1));
	if ( $query->have_posts() ) {
		while ( $query->have_posts() ) {
			$query->the_post();
			$motorcycle = get_the_ID();
			break;
		}
	}	
	/*if ( $query->have_posts() ) {
		while ( $query->have_posts() ) {
			$query->the_post();
			if (!in_array(get_the_id(), $motorcycles['motorcycles'])) {
				$motorcycles .= [get_the_ID()];
			}
		}
	}
	var_dump($motorcycles);
	$query = new WP_Query(array('post_type' => 'product', 'meta_query' => array(
		array(
			'key' => 'product_related_motorcycle',
			'value' => $motorcycles,
			'compare' => 'IN'
		),
	), 'posts_per_page' => -1));
	if ( $query->have_posts() ) {
		while ( $query->have_posts() ) {
			$query->the_post();
			if (!in_array(get_the_id(), $motorcycles['motorcycles'])) {
				$response['products'] .= wc_get_template_part('content', 'product');
			}
		}
	}
	$response = json_encode($response);*/
	$response = ($motorcycle) ? get_term_link('moto_'.$motorcycle,'partsfinder') : __('No motorcycles found');
	echo $response;
}

function create_moto_term($post_id) {
	if (!term_exists( 'moto_'.$post_id, 'partsfinder' )) {
		wp_insert_term(
			get_the_title($post_id),
			'partsfinder',
			array(
				'slug' => 'moto_'.$post_id,
			)
		);
	}
}

add_action( 'save_post', 'set_tax_partsfinder', 10,3 );
 
function set_tax_partsfinder( $post_id, $post, $update ) {
    
    if ( 'product' == $post->post_type ) {
		$terms = wp_get_post_terms($post_id, 'partsfinder');
		if ($terms) :
			foreach ($terms as $term) {
				wp_remove_object_terms( $post_id, $term->term_id, 'partsfinder' );
			}
		endif;
		$related_motos = get_field('product_related_motorcycle', $post_id);
		if ($related_motos) :
			foreach ($related_motos as $moto) {
				create_moto_term($moto);
				wp_set_object_terms( $post_id, 'moto_'.$moto, 'partsfinder', true );
			}
		endif;
		
    }	
}

//show only free shipping

/**
 * Hide shipping rates when free shipping is available.
 * Updated to support WooCommerce 2.6 Shipping Zones.
 *
 * @param array $rates Array of rates found for the package.
 * @return array
 */
function my_hide_shipping_when_free_is_available( $rates ) {
	$free = array();
	foreach ( $rates as $rate_id => $rate ) {
		if ( 'free_shipping' === $rate->method_id ) {
			$free[ $rate_id ] = $rate;
			break;
		}
	}
	return ! empty( $free ) ? $free : $rates;
}
add_filter( 'woocommerce_package_rates', 'my_hide_shipping_when_free_is_available', 100 );

add_filter( 'woocommerce_get_availability_text', 'custom_backorders_stock_availability_text', 10, 2 );
function custom_backorders_stock_availability_text( $availability, $product ) {
    if ( $product->managing_stock() && $product->is_on_backorder( 1 ) ) {
        if ( ! $product->backorders_require_notification() ) {
            $availability = "<b></b>";
        }
		else{
			$availability = "<b>AVAILABILITY</b>";
		}
    }
	else{
		$availability = "<b>AVAILABILITY</b>";
	}
    return $availability;
}