<footer id="footer">
<<<<<<< HEAD
  <?php echo do_shortcode('[mc4wp_form id="145"]'); ?>
  <footer class="footer">
    <div class="footer-top">
      <div class="wrap">
        <div class="column">
          <h3>
            CONTACT <br />
            DETAILS
          </h3>
          <div class="contact-detail">
            <p class="adres">
              <?php echo get_field('adres', 'options'); ?>
            </p>
            <a href="mailto:<?php echo get_field('mail', 'options'); ?>" class="mail">mail: <?php echo get_field('mail', 'options'); ?></a>
            <a href="tel:<?php echo get_field('mobile', 'options'); ?>" class="tel">mobile: <?php echo get_field('mobile', 'options'); ?></a>
          </div>
          <div class="social">
            <a href="<?php echo get_field('facebook', 'options'); ?>" target="_blank" rel="noopener"><img src="<?php echo get_template_directory_uri(); ?>/dist/icons/iconmonstr-facebook-wit.svg" alt="" /></a>
            <a href="<?php echo get_field('instagram', 'options'); ?>" target="_blank" rel="noopener"><img src="<?php echo get_template_directory_uri(); ?>/dist/icons/iconmonstr-instagram-wit.svg" alt="" /></a>
          </div>
        </div>
        <div class="column">
          <h3>
            FREE SHIPPING <br />
            AND RETURN*
          </h3>
          <p>* IF YOUR ORDER FITS SPECS BELOW</p>
          <p class="specs">
            <?php echo get_field('specs', 'options'); ?>
          </p>
        </div>
        <div class="column">
          <h3>
            SHOP <br />
            HOURS
          </h3>
          <p>
            <?php echo get_field('opening_hours', 'options'); ?>
          </p>
        </div>
      </div>
=======
<?php echo do_shortcode('[mc4wp_form id="145"]'); ?>
 <footer class="footer">
  <div class="footer-top">
    <div class="wrap">
      <?php if (have_rows('footer', 'options')) :
        while (have_rows('footer', 'options')) : the_row();
          get_template_part('loop', 'footer');
        endwhile;
      endif;
       
       ?>
>>>>>>> fbcb82fe34469abd9962c39ef34a523f4080451f
    </div>
    <div class="footer-bottom">
      <div class="wrap">
        <a href="#top" class="backto">
          <img src="<?php echo get_template_directory_uri(); ?>/dist/icons/backto.svg" alt="" />
          <p>Back to top</p>
        </a>
        <div class="right">
          <p class="eflavours" style="margin-right: 3rem;">POWERED BY <a href="http://eflavours.be" target="_blank" rel="noopener noreferrer">EFLAVOURS</a></p>
          <p>ALL RIGHTS RESERVED 2021</p>
          <?php wp_nav_menu(array('theme_location' => 'voorwaarden', 'menu_class' => 'footer-bottom-menu', 'container' => false));  ?>
        </div>
      </div>
    </div>
  </footer>
  <?php wp_footer(); ?>
  </body>

  </html>