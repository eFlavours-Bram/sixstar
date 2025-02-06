<?php
get_header();
while (have_posts()): the_post();
	$url = home_url() . '/partsfinder/moto_'.get_the_id();
	wp_redirect( $url );
	exit;
endwhile;
get_footer();
