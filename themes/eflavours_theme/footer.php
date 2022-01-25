<footer id="footer">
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