<?php /* Template Name: Homepage */ ?>
<?php get_header(); ?>

<!-- LANDING SLIDER -->
<?php if (have_rows('slider')) : ?>
<section class="landing">
    <div class="landing-slider">
        <?php while (have_rows('slider')) : the_row(); 
            $link = get_sub_field('slider_button'); ?>
            <div class="myslide">
                <div class="myslide-content">
                    <h1><?php echo esc_html(get_sub_field('slider_title')); ?></h1>
                    <p><?php echo esc_html(get_sub_field('slider_content')); ?></p>
                    <?php if ($link && isset($link['url'], $link['title'])) : ?>
                        <a href="<?php echo esc_url($link['url']); ?>" class="btn">
                            <?php echo esc_html($link['title']); ?>
                        </a>
                    <?php endif; ?>
                </div>
                <div class="myslide-foto">
                    <img src="<?php echo esc_url(get_sub_field('slider_image')); ?>" alt="" />
                </div>
            </div>
        <?php endwhile; ?>
    </div>
</section>
<?php endif; ?>

<!-- HIGHLIGHTED PRODUCTS -->
<?php
$tax_query = array(
    array(
        'taxonomy' => 'product_visibility',
        'field'    => 'name',
        'terms'    => 'featured',
        'operator' => 'IN',
    ),
);

$featured_query = new WP_Query(array(
    'post_type'           => 'product',
    'post_status'         => 'publish',
    'ignore_sticky_posts' => 1,
    'posts_per_page'      => 8,
    'order'               => 'ASC',
    'tax_query'           => $tax_query,
));

if ($featured_query->have_posts()) : ?>
<section class="wrap">
    <div class="headers">
        <h3><?php _e('Highlighted Products', 'sixstar'); ?></h3>
    </div>
    <div class="kijker">
        <?php while ($featured_query->have_posts()) : $featured_query->the_post();
            get_template_part('loop', 'productcard');
        endwhile;
        wp_reset_postdata(); ?>
    </div>
</section>
<?php endif; ?>

<!-- DISCOVER HIGHLIGHTS -->
<?php if (have_rows('highlight_discover')) : ?>
<section class="wrap">
    <div class="kijker cta">
        <?php while (have_rows('highlight_discover')) : the_row();
            get_template_part('loop', 'discover');
        endwhile; ?>
    </div>
</section>
<?php endif; ?>

<!-- HOME COLLECTIONS -->
<?php
$collections = get_terms(array(
    'taxonomy'   => 'collection',
    'orderby'    => 'name',
    'order'      => 'ASC',
    'hide_empty' => false,
    'meta_query' => array(
        array(
            'key'     => 'Collection_on_homepage',
            'value'   => '1',
            'compare' => '='
        )
    )
));

if (!empty($collections)) : ?>
<section class="home-collections">
    <div class="headers">
        <h3><?php _e('Our Collections', 'sixstar'); ?></h3>
    </div>
    <div class="banners">
        <?php $counter = 0; ?>
        <?php foreach ($collections as $collection) : ?>
            <div class="banner <?php echo ($counter % 2 == 1) ? 'right' : ''; ?>">
                <div class="banner-content">
                    <h2><?php echo esc_html(get_field('collection_title', $collection)); ?></h2>
                    <p><?php echo esc_html($collection->description); ?></p>
                    <a href="<?php echo esc_url(get_term_link($collection)); ?>" class="btn">
                        <?php printf(__('Shop the %s Collection', 'sixstar'), esc_html($collection->name)); ?>
                    </a>
                </div>
                <div class="banner-foto">
                    <img src="<?php echo esc_url(get_field('collection_image', $collection)); ?>" alt="" />
                </div>
            </div>
        <?php $counter++; endforeach; ?>
    </div>
</section>
<?php endif; ?>

<!-- PRODUCT CATEGORIES -->
<?php
$cats = get_categories(array(
    'taxonomy'   => 'product_cat',
    'type'       => 'product',
    'parent'     => 0,
    'hide_empty' => false
));

if (!empty($cats)) : ?>
<section class="wrap">
    <div class="headers">
        <h3><?php _e('Webshop Categories', 'sixstar'); ?></h3>
    </div>
    <div class="product-categories">
        <?php foreach ($cats as $cat) : 
            $thumbnail_id = get_term_meta($cat->term_id, 'thumbnail_id', true);
            $image = wp_get_attachment_url($thumbnail_id); ?>
            <div class="kaart-category">
                <a href="<?php echo esc_url(get_term_link($cat)); ?>" class="foto-cont">
                    <?php if ($image) : ?>
                        <img src="<?php echo esc_url($image); ?>" alt="<?php echo esc_attr($cat->name); ?>" />
                    <?php endif; ?>
                </a>
                <p class="category-name"><?php echo esc_html($cat->name); ?></p>
            </div>
        <?php endforeach; ?>
    </div>
</section>
<?php endif; ?>

<?php get_footer(); ?>