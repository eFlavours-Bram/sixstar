<footer id="footer">
    <?php echo do_shortcode('[mc4wp_form id="145"]'); ?>

    <div class="footer">
        <!-- Footer Top -->
        <div class="footer-top">
            <div class="wrap">
                <?php 
                if (have_rows('footer', 'options')) :
                    while (have_rows('footer', 'options')) : the_row();
                        get_template_part('loop', 'footer');
                    endwhile;
                endif;
                ?>
            </div>
        </div>

        <!-- Footer Bottom -->
        <div class="footer-bottom">
            <div class="wrap">
                <a href="#top" class="backto">
                    <img src="<?php echo esc_url(get_template_directory_uri() . '/dist/icons/backto.svg'); ?>" alt="<?php _e('Back to top icon', 'sixstar'); ?>" />
                    <p><?php _e('Back to top', 'sixstar'); ?></p>
                </a>

                <div class="right">
                    <p class="eflavours">
                        <?php _e('POWERED BY', 'sixstar'); ?> 
                        <a href="http://eflavours.be" target="_blank" rel="noopener noreferrer">EFLAVOURS</a>
                    </p>
                    <p>
                        <?php printf(__('ALL RIGHTS RESERVED %s', 'sixstar'), date('Y')); ?>
                    </p>

                    <?php 
                    wp_nav_menu(array(
                        'theme_location' => 'voorwaarden', 
                        'menu_class' => 'footer-bottom-menu', 
                        'container' => false
                    ));  
                    ?>
                </div>
            </div>
        </div>
    </div>

    <?php wp_footer(); ?>
</footer>
</body>
</html>