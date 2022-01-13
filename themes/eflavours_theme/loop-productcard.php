<?php $product = wc_get_product( get_the_ID() ); ?>
<div class="kijker-kaart-product">
    <a href="<?php echo $product->get_permalink(); ?>" class="foto-cont">
        <?php the_post_thumbnail(); ?>
    </a>
    <p class="product-name"><?php the_title(); ?></p>
    <?php if($product->is_on_sale()) :?>
    <p class="product-prijs"><span class="reg-price">€<?php echo $product->regular_price; ?></span> €<?php echo $product->price; ?></p>
    <?php else : ?>
    <p class="product-prijs"> €<?php echo $product->price; ?></p>  
    <?php endif; ?>
</div>
