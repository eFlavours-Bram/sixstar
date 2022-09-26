<?php
get_header();
while (have_posts()): the_post();
?>

<section>
	    <div class="wrap">
				<?php wc_get_template_part('content', 'single-product'); ?>
		</div>
	</section>
<?php
endwhile;
get_footer();