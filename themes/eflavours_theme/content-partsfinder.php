<?php 
$moto=0;
if (is_tax('partsfinder')) {
	$tax = get_queried_object();
	$moto = substr($tax->slug, 5);
	if ($moto) {
		$brand = wp_get_post_terms($moto,'brands');
		$brand = wp_get_post_terms($moto,'type');
		$bouwjaar = wp_get_post_terms($moto,'bouwjaar');
	}
}
?>
<div class="parts-finder">
	<div class="parts-finder-image"><?php echo wp_get_attachment_image(get_field('partsfinder_image', 'option'),'medium'); ?></div>
	<div class="parts-finder-content">
		<h3 class="parts-finder-title"><?php the_field('partsfinder_title', 'option'); ?></h3>
		<div class="filter-parts">
			<div class="filter-brands">
				<select name="brands" id="brands">
					<option value="">Choose a brand</option>
					<?php $brands = filter_terms_by_cpt('brands','motorcycle');
					foreach($brands as $brand):
					?>
					<option value="<?php echo $brand->slug ?>"><?php echo $brand->name ?></option>
					<?php endforeach; ?>
				</select>
			</div>
			<div class="filter-types" id="types">
			</div>
			<div class="filter-years" id="years">
			</div>
		</div>
	</div>
</div>