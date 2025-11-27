import pkg from 'gulp';
const { src, dest, watch, series, parallel } = pkg;

import yargs from 'yargs';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
const sass = gulpSass(dartSass);

import cleanCss from 'gulp-clean-css';
import gulpif from 'gulp-if';
import postcss from 'gulp-postcss';
import autoprefixer from 'autoprefixer';
import sourcemaps from 'gulp-sourcemaps';
import imagemin from 'gulp-imagemin';
import del from 'del';
import webpack from 'webpack-stream';
import named from 'vinyl-named';
import browserSync from 'browser-sync';
import zip from 'gulp-zip';
import info from './package.json' with { type: 'json' };
import replace from 'gulp-replace';
import wpPot from 'gulp-wp-pot';

const PRODUCTION = yargs.argv.prod;
const server = browserSync.create();

// BrowserSync
export const serve = done => {
  server.init({ proxy: 'http://sixstar.local/' });
  done();
};

export const reload = done => {
  server.reload();
  done();
};

// Clean dist folder
export const clean = () => del(['dist']);

// Compile SCSS
export const styles = () => {
  return src('src/scss/app.scss')
    .pipe(gulpif(!PRODUCTION, sourcemaps.init()))
    .pipe(sass().on('error', sass.logError))
    .pipe(gulpif(PRODUCTION, postcss([autoprefixer])))
    .pipe(gulpif(PRODUCTION, cleanCss({ compatibility: 'ie8' })))
    .pipe(gulpif(!PRODUCTION, sourcemaps.write()))
    .pipe(dest('dist/css'))
    .pipe(server.stream());
};

// Optimize images
export const images = () => {
  return src('src/images/**/*.{jpg,jpeg,png,svg,gif}')
    .pipe(gulpif(PRODUCTION, imagemin()))
    .pipe(dest('dist/images'));
};

// Copy other files
export const copy = () => {
  return src(['src/**/*', '!src/{images,js,scss}', '!src/{images,js,scss}/**/*'])
    .pipe(dest('dist'));
};

// Compile JS with Webpack
export const scripts = () => {
  return src('src/js/app.js')
    .pipe(named())
    .pipe(
      webpack({
        module: {
          rules: [
            {
              test: /\.js$/,
              use: {
                loader: 'babel-loader',
                options: { presets: [] }
              }
            }
          ]
        },
        mode: PRODUCTION ? 'production' : 'development',
        devtool: !PRODUCTION ? 'inline-source-map' : false,
        output: { filename: '[name].js' },
        externals: { jquery: 'jQuery' }
      })
    )
    .pipe(dest('dist/js'));
};

// Compress theme into zip
export const compress = () => {
  return src([
    '**/*',
    '!node_modules{,/**}',
    '!bundled{,/**}',
    '!src{,/**}',
    '!.babelrc',
    '!.gitignore',
    '!gulpfile.babel.js',
    '!package.json',
    '!package-lock.json'
  ])
    .pipe(gulpif(file => file.relative.split('.').pop() !== 'zip', replace('_themename', info.name)))
    .pipe(zip(`${info.name}.zip`))
    .pipe(dest('bundled'));
};

// Generate .pot file
export const pot = () => {
  return src('**/*.php')
    .pipe(
      wpPot({
        domain: '_themename',
        package: info.name
      })
    )
    .pipe(dest(`languages/${info.name}.pot`));
};

// Watch files for changes
export const watchForChanges = () => {
  watch('src/scss/**/*.scss', styles);
  watch('src/images/**/*.{jpg,jpeg,png,svg,gif}', series(images, reload));
  watch(['src/**/*', '!src/{images,js,scss}', '!src/{images,js,scss}/**/*'], series(copy, reload));
  watch('src/js/**/*.js', series(scripts, reload));
  watch('**/*.php', reload);
};

// Development task
export const dev = series(clean, parallel(styles, images, copy, scripts), serve, watchForChanges);

// Build task
export const build = series(clean, parallel(styles, images, copy, scripts), pot, compress);

export default dev;
