<?php 
    $link = get_sub_field('highlight_link');
?>
<div class="kaart-cta">
    <a href="<?php echo $link['url']; ?>" class="foto-cont">
    <?php if(get_sub_field('highlight_image')): ?>
        <img src="<?php echo get_sub_field('highlight_image'); ?>" alt="" />
    <?php endif; ?>
    </a>
    <div class="content">
        <h3>
            <?php echo get_sub_field('highlight_text'); ?>
        </h3>
        <div class="brands">
        <?php if(get_sub_field('highlight_logos')): ?>
            <img src="<?php echo get_sub_field('highlight_logos'); ?>" alt="" />
            <?php endif; ?>
        </div>
        <a href="<?php echo $link['url']; ?>" class="btn"> <?php echo $link['title']; ?></a>
    </div>
</div>