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
	define('_S_VERSION', '1.0.3');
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

/** PERFORMANCE DISABLES */
add_filter('wpml_show_notice', '__return_false');
add_filter('wpml_admin_show_language_switcher_notice', '__return_false');
add_filter('wpml_hide_upgrade_notice', '__return_true');
add_filter('wpml_st_load_string_package', '__return_false' );
add_filter('woocommerce_admin_disabled', '__return_true' );
add_filter( 'woocommerce_cart_hash', '__return_false' );
add_filter( 'woocommerce_cart_fragments', '__return_empty_array' );
add_filter('action_scheduler_enable_logging', '__return_false' );
add_filter('wpseo_indexing_enabled', '__return_false');
add_action('admin_head', function() {
    remove_all_actions('admin_notices');
    remove_all_actions('all_admin_notices');
});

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
	wp_enqueue_style('_themename-stylesheet', get_template_directory_uri() . '/dist/css/app.css', array(), '1.1.0', 'all');

	wp_register_script('_themename-scripts', get_template_directory_uri() . '/dist/js/app.js', array("jquery"), '1.1.0', true);
	wp_localize_script('_themename-scripts', 'ajax_object', array('ajax_url' => admin_url('admin-ajax.php')));
	wp_enqueue_script('_themename-scripts');
    if ( ! is_user_logged_in() ) {
        //wp_deregister_style('dashicons');
		wp_dequeue_style( 'wp-block-library' );
		wp_dequeue_style( 'wc-blocks-style' );
    }	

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

add_filter( 'woocommerce_enable_legacy_rest_api', '__return_false' );

// custom taxonomy
function disable_woocommerce_product_tags() {
    unregister_taxonomy_for_object_type( 'product_tag', 'product' );
}
//add_action( 'init', 'disable_woocommerce_product_tags' );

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
		'show_ui'                    => false,
		'show_admin_column'          => false,
		'show_in_nav_menus'          => false,
		'show_tagcloud'              => false,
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


if (function_exists('acf_add_options_page')) {
	acf_add_options_page();
}

function filter_terms_by_cpt($taxonomy, $post_types=array()) {
    $cache_key = 'filter_terms_' . md5($taxonomy . serialize($post_types));
    $terms = get_transient($cache_key);
    if ($terms !== false) return $terms;

    $args = array(
        'post_type'      => $post_types,
        'posts_per_page' => -1,
        'fields'         => 'ids',
        'no_found_rows'  => true
    );
    $posts = get_posts($args);

    if (empty($posts)) return array();

    $terms = get_terms(array(
        'taxonomy'   => $taxonomy,
        'hide_empty' => true,
        'object_ids' => $posts
    ));

    set_transient($cache_key, $terms, HOUR_IN_SECONDS);
    return $terms;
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

add_filter( 'woocommerce_get_availability_text', 'sixstar_get_availability_text', 5, 2 );

function sixstar_get_availability_text( $availability, $product ) {

	$product_id = $product->get_id();
	
	$backorder_description = __( "Temporarily out of stock, but you can order today and we’ll ship when it’s restocked (1-2 days)", "woocommerce" );

	if ( $product->managing_stock() && $product->is_on_backorder( 1 ) ) {
		$availability = $product->backorders_require_notification() ? esc_html( $backorder_description ) : '';
	} elseif ( ! $product->managing_stock() && $product->is_on_backorder( 1 ) ) {
		$availability = esc_html( $backorder_description );
	}

	return $availability;
}

add_action('rest_api_init', function () {
    register_rest_route('sixstar/v1', '/filter-parts', array(
        'methods'  => 'POST',
        'callback' => 'sixstar_filter_parts_rest',
        'permission_callback' => '__return_true' // public endpoint
    ));
});

function sixstar_filter_parts_rest(WP_REST_Request $request) {

    $brands = (array) $request->get_param('brands');
    $types  = (array) $request->get_param('types');
    $years  = (array) $request->get_param('years');

    $cache_key = 'rest_parts_' . md5(wp_json_encode([$brands,$types,$years]));
    $cached = get_transient($cache_key);
    if ($cached !== false) {
        return $cached;
    }

    // ---------------------------
    // 1. TYPES (filter by brands)
    // ---------------------------
    $types_result = array();
    if (!empty($brands)) {
        $args = array(
            'post_type'      => 'motorcycle',
            'posts_per_page' => -1,
            'fields'         => 'ids',
            'tax_query'      => array(
                array(
                    'taxonomy' => 'brands',
                    'field'    => 'slug',
                    'terms'    => $brands
                )
            ),
            'no_found_rows'  => true
        );
        $q = new WP_Query($args);
        foreach ($q->posts as $id) {
            foreach (wp_get_post_terms($id, 'type') as $t) {
                $types_result[$t->slug] = $t->name;
            }
        }
    }

    // ---------------------------
    // 2. YEARS (filter by brands + types)
    // ---------------------------
    $years_result = array();
    if (!empty($brands) && !empty($types)) {
        $args = array(
            'post_type'      => 'motorcycle',
            'posts_per_page' => -1,
            'fields'         => 'ids',
            'tax_query'      => array(
                'relation' => 'AND',
                array(
                    'taxonomy' => 'brands',
                    'field'    => 'slug',
                    'terms'    => $brands
                ),
                array(
                    'taxonomy' => 'type',
                    'field'    => 'slug',
                    'terms'    => $types
                )
            ),
            'no_found_rows'  => true
        );
        $q = new WP_Query($args);
        foreach ($q->posts as $id) {
            foreach (wp_get_post_terms($id, 'bouwjaar') as $t) {
                $years_result[$t->slug] = $t->name;
            }
        }
    }

    // ---------------------------
    // 3. FINAL LINK
    // ---------------------------
    $final_link = '';
    if (!empty($brands) && !empty($types) && !empty($years)) {
        $args = array(
            'post_type'      => 'motorcycle',
            'posts_per_page' => 1,
            'fields'         => 'ids',
            'tax_query'      => array(
                'relation' => 'AND',
                array(
                    'taxonomy' => 'brands',
                    'field'    => 'slug',
                    'terms'    => $brands
                ),
                array(
                    'taxonomy' => 'type',
                    'field'    => 'slug',
                    'terms'    => $types
                ),
                array(
                    'taxonomy' => 'bouwjaar',
                    'field'    => 'slug',
                    'terms'    => $years
                )
            ),
            'no_found_rows' => true
        );
        $q = new WP_Query($args);

        if ($q->have_posts()) {
            $id = $q->posts[0];
            $final_link = get_term_link(
                sanitize_title(get_the_title($id)) . "-$id",
                'partsfinder'
            );
        } else {
            $final_link = "No motorcycles found";
        }
    }

    $response = array(
        'types' => $types_result,
        'years' => $years_result,
        'link'  => $final_link
    );

    set_transient($cache_key, $response, 10 * MINUTE_IN_SECONDS);

    return $response;
}

function create_moto_term($post_id) {
	$title = get_the_title($post_id);
	$slug = sanitize_title($title).'_'.$post_id;
	if (!term_exists( $slug, 'partsfinder' )) {
		wp_insert_term(
			$title,
			'partsfinder',
			array(
				'slug' => $slug,
			)
		);
	}
}

function schedule_partsfinder_update($post_id, $post, $update) {
    if ('product' !== $post->post_type) return;

    // Skip WPML translations
    if ( function_exists('wpml_get_original_element') && wpml_get_original_element($post_id) ) {
        return;
    }

    // Schedule async job if not already scheduled
    if ( ! as_next_scheduled_action('update_partsfinder_terms', [$post_id]) ) {
        as_schedule_single_action(time(), 'update_partsfinder_terms', [$post_id]);
    }
}
add_action('save_post', 'schedule_partsfinder_update', 10, 3);

function async_update_partsfinder_terms($post_id) {
    $related_motos = get_field('product_related_motorcycle', $post_id);
    if (empty($related_motos)) return;

    global $wpdb;

    $new_terms = [];
    $slug_to_name = [];

    foreach ($related_motos as $moto_id) {
        $slug = sanitize_title(get_the_title($moto_id)) . '-' . $moto_id;
        $new_terms[] = $slug;
        $slug_to_name[$slug] = get_the_title($moto_id);
    }

    $placeholders = implode(',', array_fill(0, count($slug_to_name), '%s'));
    $existing_slugs = $wpdb->get_col(
        $wpdb->prepare(
            "SELECT slug FROM {$wpdb->terms} WHERE slug IN ($placeholders)",
            ...array_keys($slug_to_name)
        )
    );

    $terms_to_create = array_diff(array_keys($slug_to_name), $existing_slugs);
    $term_ids_to_create = [];

    if (!empty($terms_to_create)) {
        $insert_values = [];
        foreach ($terms_to_create as $slug) {
            $insert_values[] = $wpdb->prepare("(%s,%s,0)", $slug_to_name[$slug], $slug);
        }
        $sql = "INSERT INTO {$wpdb->terms} (name, slug, term_group) VALUES " . implode(',', $insert_values);
        $wpdb->query($sql);

        $term_ids = $wpdb->get_col(
            "SELECT term_id FROM {$wpdb->terms} WHERE slug IN ('" . implode("','", $terms_to_create) . "')"
        );

        $taxonomy_values = [];
        foreach ($term_ids as $term_id) {
            $taxonomy_values[] = $wpdb->prepare("(%d,%s,'',0,0)", $term_id, 'partsfinder');
        }

        if (!empty($taxonomy_values)) {
            $sql = "INSERT INTO {$wpdb->term_taxonomy} (term_id, taxonomy, description, parent, count) VALUES " . implode(',', $taxonomy_values);
            $wpdb->query($sql);
        }
    }

    $current_terms = wp_get_post_terms($post_id, 'partsfinder', ['fields' => 'slugs']);
    if ( array_diff($current_terms, $new_terms) || array_diff($new_terms, $current_terms) ) {
        wp_set_object_terms($post_id, $new_terms, 'partsfinder');
    }
}
add_action('update_partsfinder_terms', 'async_update_partsfinder_terms');

function show_editor_message_optimized($messages) {
    global $post;
    if ('motorcycle' !== $post->post_type) return $messages;

    $brands = wp_get_post_terms($post->ID, 'brands', ['fields' => 'ids']);
    $types  = wp_get_post_terms($post->ID, 'type', ['fields' => 'ids']);
    $years  = wp_get_post_terms($post->ID, 'bouwjaar', ['fields' => 'ids']);

    if (empty($brands) || empty($types) || empty($years)) return $messages;

    $args = [
        'post_type'      => 'motorcycle',
        'post_status'    => ['publish', 'draft', 'pending'],
        'fields'         => 'ids', // lightweight
        'posts_per_page' => 2,     // stop after 2 posts
        'tax_query'      => [
            'relation' => 'AND',
            ['taxonomy' => 'brands',   'terms' => $brands],
            ['taxonomy' => 'type',     'terms' => $types],
            ['taxonomy' => 'bouwjaar', 'terms' => $years],
        ],
        'exclude' => [$post->ID],
    ];

    $query = new WP_Query($args);
    if ($query->have_posts()) {
        add_settings_error(
            'duplicate_motorcycle',
            '',
            'There is already a Motorcycle with the same Brand, Type and Construction Year',
            'error'
        );
        settings_errors('duplicate_motorcycle');
        // Optionally: set status to draft instead of trash
        wp_update_post(['ID' => $post->ID, 'post_status' => 'draft']);
    }
    wp_reset_postdata();
    return $messages;
}
add_action('post_updated_messages', 'show_editor_message_optimized');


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

add_theme_support( 'wc-product-gallery-lightbox' );
add_theme_support( 'wc-product-gallery-slider' );

function product_tax( $query ) {
	if( !is_admin() && $query->is_main_query() && $query->is_tax('brands')) {
        $query->set( 'post_type', array('product' ) );
    }

  
}
add_action( 'pre_get_posts', 'product_tax', 1 );

add_filter( 'facetwp_indexer_post_types', function( $post_types ) {
    return array( 'product', 'product_variation' );
});
