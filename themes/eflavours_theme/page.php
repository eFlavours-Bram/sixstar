<?php
/**
 * The template for displaying all pages
 *
 * This is the template that displays all pages by default.
 * Please note that this is the WordPress construct of pages
 * and that other 'pages' on your WordPress site may use a
 * different template.
 *
 * @link https://developer.wordpress.org/themes/basics/template-hierarchy/
 *
 * @package eflavours_theme
 */

get_header();

?>
<section class="breadcrumbs wrap">
<?php echo do_shortcode("[breadcrumb]"); ?>
</section>
<section class="wrap">
	<div class="headers">
    	<h3><?php echo the_title(); ?></h3>
	</div>
		<?php the_content(); ?>
</section>
<?php
get_footer();
