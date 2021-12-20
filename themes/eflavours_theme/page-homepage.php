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

<section class="landing">
	<div class="wrap">
		<div class="landing-content">
			<div>
				<h1><?php echo the_field('home_title'); ?></h1>
				<a href="/shop/" class="btn">ontdek onze webshop</a>
			</div>
		</div>
	</div>
	<div class="img-cont">
		<?php the_post_thumbnail() ?> 
	</div>
</section>
<!-- menu as cards -->
<section class="card-menu-sec">
	<div class="wrap">
		<div class="card-menu">
			<?php 
			if (have_rows('tiles')) :
				while (have_rows('tiles')) : the_row(); ?>
					<div class="card">
						<a href="<?php echo get_sub_field('tile_link')['url'] ?>">
							<img src="<?php echo get_sub_field('tile_image') ?>" alt="" />
							<span><?php echo get_sub_field('tile_link')['title'] ?></span>
						</a>
					</div>	
			<?php
				endwhile;
			endif;
			?>
		</div>
	</div>
</section>
<!-- 4 products in de kijker // jquery tabs-->
<section class="kijker-shop kijker">
	<div class="wrap">
		<p class="red">Shop</p>
		<h2>Producten in de Kijker</h2>

		<div id="kijker-shop-tabs">
			<ul>
				<li><a href="#tabs-1">Machines</a></li>
				<li><a href="#tabs-2">Verpakkingen</a></li>
				<li><a href="#tabs-3">Vormen</a></li>
				<li><a href="#tabs-4">Toebehoren</a></li>
			</ul>
			<div id="tabs-1">
				<div class="kijker-shop-products">
					<?php
					$args = array(
						'post_type' => 'product',
						"product_cat" => 'machines'
					);
					$query = new WP_Query($args);
				
					if ( $query->have_posts() ) : while ($query->have_posts()) : $query->the_post();
							get_template_part('loop','product');
						endwhile;
						wp_reset_postdata();
					endif; ?>
				</div>
			</div>
			<div id="tabs-2">
				<div class="kijker-shop-products">
					<?php
					$args = array(
						'post_type' => 'product',
						"product_cat" => 'verpakkingen'
					);
					$query = new WP_Query($args);
				
					if ( $query->have_posts() ) : while ($query->have_posts()) : $query->the_post();
							get_template_part('loop','product');
						endwhile;
						wp_reset_postdata();
					endif; ?>
				</div>
			</div>
			<div id="tabs-3">
				<div class="kijker-shop-products">
					<?php
					$args = array(
						'post_type' => 'product',
						"product_cat" => 'vormen'
					);
					$query = new WP_Query($args);
				
					if ( $query->have_posts() ) : while ($query->have_posts()) : $query->the_post();
							get_template_part('loop','product');
						endwhile;
						wp_reset_postdata();
					endif; ?>
				</div>
			</div>
			<div id="tabs-4">
				<div class="kijker-shop-products">
					<?php
					$args = array(
						'post_type' => 'product',
						"product_cat" => 'toebehoren'
					);
					$query = new WP_Query($args);
				
					if ( $query->have_posts() ) : while ($query->have_posts()) : $query->the_post();
							get_template_part('loop','product');
						endwhile;
						wp_reset_postdata();
					endif; ?>
				</div>
			</div>
		</div>
	</div>
</section>
<!-- Testimonials // slick carosel -->
<section class="bg-offwhite kijker">
	<div class="wrap">
		<p class="red">Ontdek onze producten</p>
		<h2>Testimonials</h2>
		<div class="team-slider">
			<?php 
			$args = array(
				'post_type' => 'reviews',
				'order' => 'ASC',
				'post_per_page' => '3',
			);
			$query = new WP_Query($args);
			if ($query->have_posts()) :
				while ($query->have_posts()) : $query->the_post();
					get_template_part('loop', 'review');
				endwhile;
				wp_reset_postdata();
			endif;
			?>
		</div>
	</div>
</section>
<!-- brands -->
<section class="brands-sec">
	<div class="wrap">
		<div class="brands-container">
			<?php 
			$args = array(
				'post_type' => 'brands',
				'order' => 'ASC',
				'post_per_page' => '-1',
			);
			$query = new WP_Query($args);
			if ($query->have_posts()) :
				while ($query->have_posts()) : $query->the_post();
					echo '<a href="'; echo the_field('brand_url'); echo'"><img src="'; echo the_field('brand_image'); echo '" alt="" /></a>';
				endwhile;
				wp_reset_postdata();
			endif;
			?>
		</div>
	</div>
</section>
<!-- links and fotos // gridlink -->
<section class="gridlink-sec">
	<div class="gridlink">
	<?php
		$count = 0;
		if (have_rows('post_content')) {
			while (have_rows('post_content')) {
				the_row();
				if ($count % 2 === 0) : ?>
					<div class="gridlink-card">
						<img src="<?php echo get_sub_field('post_image') ?>" alt="" />
					</div>
					<div class="gridlink-card">
						<p class="red">Mol d'Art</p>
						<h2><?php echo get_sub_field('post_title') ?></h2>
						<a href="<?php echo get_sub_field('post_url') ?>" class="btn">lees meer</a>
					</div>
				<?php
					$count++;
				else : ?>
					<div class="gridlink-card">
						<p class="red">Mol d'Art</p>
						<h2><?php echo get_sub_field('post_title') ?></h2>
						<a href="<?php echo get_sub_field('post_url') ?>" class="btn">lees meer</a>
					</div>
					<div class="gridlink-card">
						<img src="<?php echo get_sub_field('post_image') ?>" alt="" />
					</div>
		<?php
					$count++;
				endif;
			}
		} ?>
	</div>
</section>

<?php
get_footer();