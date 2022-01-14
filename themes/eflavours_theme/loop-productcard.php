<?php $product = wc_get_product( get_the_ID() ); ?>
<div class="kijker-kaart-product">
    <a href="<?php echo $product->get_permalink(); ?>" class="foto-cont">
        <?php the_post_thumbnail(); ?>
    </a>
    <p class="product-name"><?php the_title(); ?></p>
    <p class="product-prijs"><?php echo $product->get_price_html(); ?></p>  
    <?php //var_dump($product); ?>
</div>
