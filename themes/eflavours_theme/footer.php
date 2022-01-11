<footer id="footer">
<div class="newsletter">
  <div class="wrap">
    <div class="newsletter-header">
      <h2>
        <span>check out</span>
        <span>our</span>
        <span>newsletter</span>
      </h2>
      <p>
        Sign up here for our newsletter and receive interesting monthly updates.
      </p>
    </div>
    <div class="newsletter-form">
      <input type="text" placeholder="Your name*" />
      <input type="text" placeholder="Your Email-adress*" />
      <button class="btn">Subscribe</button>
    </div>
  </div>
</div>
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
        <a href="<?php echo get_field('facebook', 'options'); ?>" target="_blank" rel="noopener"><img src="<?php echo get_template_directory_uri() ; ?>/dist/icons/iconmonstr-facebook-1.svg" alt="" /></a>
		<a href="<?php echo get_field('instagram', 'options'); ?>" target="_blank" rel="noopener"><img src="<?php echo get_template_directory_uri() ; ?>/dist/icons/iconmonstr-instagram-11.svg" alt="" /></a>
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
  </div>
  <div class="footer-bottom">
    <div class="wrap">
      <a href="#top" class="backto">
        <img src="<?php echo get_template_directory_uri() ; ?>/dist/icons/backto.svg" alt="" />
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