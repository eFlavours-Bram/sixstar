<div class="column">
    <h3>
        <?php echo get_sub_field('footer_title'); ?>
    </h3>
    <div class="contact-detail">
        <?php echo get_sub_field('footer_content'); ?>
    </div>
    <?php if (get_sub_field('show_socials')) : ?>
    <div class="social">
        <a href="<?php echo get_field('facebook', 'options'); ?>" target="_blank" rel="noopener"><img
                src="<?php echo get_template_directory_uri() ; ?>/dist/icons/iconmonstr-facebook-1.svg" alt="" /></a>
        <a href="<?php echo get_field('instagram', 'options'); ?>" target="_blank" rel="noopener"><img
                src="<?php echo get_template_directory_uri() ; ?>/dist/icons/iconmonstr-instagram-11.svg" alt="" /></a>
    </div>
    <?php endif; ?>
</div>