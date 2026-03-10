<?php get_header(); ?>

<section class="page-404">
    <div class="wrap">
        <div class="sec-margin">
            <h3>
                <?php _e('Sorry, this page is unavailable.', 'sixstar'); ?>
            </h3>
            <p>
                <?php 
                printf(
                    __('The link you clicked may be broken or the page may have been removed. <a href="%s">Back to Home</a>', 'sixstar'),
                    esc_url( home_url( '/' ) )
                ); 
                ?>
            </p>
        </div>
    </div>
</section>

<?php get_footer(); ?>