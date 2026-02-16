<?php
$moto=0;
if (is_tax('partsfinder')) {
	$tax = get_queried_object();
	$moto = substr($tax->slug, 5);
}
$sbrand = ($moto) ? wp_get_post_terms($moto,'brands') : array();
$stype = ($moto) ? wp_get_post_terms($moto,'type') : array();
$syear = ($moto) ? wp_get_post_terms($moto,'bouwjaar') : array();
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
					<option value="<?php echo $brand->slug ?>"<?php if ($sbrand) { if($brand->term_id == $sbrand[0]->term_id) { echo ' selected';}} ?>><?php echo $brand->name ?></option>
					<?php endforeach; ?>
				</select>
			</div>
			<div class="filter-types">
				<?php if ($sbrand) : 
				$types = [];
				$query = new WP_Query(array('post_type' => 'motorcycle', 'fields' => 'ids', 'tax_query' => array(array('taxonomy' => 'brands', 'terms' => $sbrand[0]->term_id)), 'posts_per_page' => -1));
				if ( !empty($query->posts) ) {
					foreach ( $query->posts as $post_id ) { // loop directly over IDs
						$terms = wp_get_post_terms($post_id, 'type');
						foreach ($terms as $term) {
							$years[$term->term_id] = $term;
						}
					}
				}
				if ($types) { ?>
				<select name="types" id="types">
						<?php foreach ($types as $type) { ?>
							<option value="<?php echo $type->slug; ?>"<?php if ($type->term_id == $stype[0]->term_id) { echo ' selected';} ?>><?php echo $type->name; ?></option>	
						<?php } ?>
				</select>
			<?php } endif; wp_reset_postdata(); ?>
			</div>
			<div class="filter-years">
			<?php if ($stype) : 
				$years = [];
				$query = new WP_Query(array('post_type' => 'motorcycle', 'fields' => 'ids', 'tax_query' => array('relation' => 'AND', array('taxonomy' => 'brands', 'terms' => $sbrand[0]->term_id), array('taxonomy' => 'type', 'terms' => $stype[0]->term_id)), 'posts_per_page' => -1));
				if ( !empty($query->posts) ) {
					foreach ( $query->posts as $post_id ) { // loop directly over IDs
						$terms = wp_get_post_terms($post_id, 'bouwjaar');
						foreach ($terms as $term) {
							$years[$term->term_id] = $term;
						}
					}
				}
				if ($years) { ?>
				<select name="years" id="years">
						<?php foreach ($years as $year) { ?>
							<option value="<?php echo $year->slug; ?>"<?php if ($year->term_id == $syear[0]->term_id) { echo ' selected';} ?>><?php echo $year->name; ?></option>	
						<?php } ?>
				</select>
			<?php } endif; wp_reset_postdata(); ?>
			</div>
		</div>
	</div>
</div>