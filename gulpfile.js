import { src, dest, watch, series } from 'gulp';
import gulpSass from 'gulp-sass';
import * as dartSass from 'sass';
import imagemin from 'gulp-imagemin';

// compilar CSS
const sass = gulpSass(dartSass);
// const purgecss = require('gulp-purgecss');
// const rename = require('gulp-rename');

function css(done) {
    // identificar el archivo principal
    src('src/scss/app.scss')
        // compilar sass
        .pipe(sass())
        // exportar o guardar en una ubicación
        .pipe(dest('build/css'));

    done();
}

    // function cssbuil(done){
    //     src('build/css/app.css')
    //      .pipe(rename({
    //          suffix: '.min'
    //      }))
    //      .pipe(purgecss({
    //         content: ['index.html']
    //      }))
    //      .pipe(dest('build/css'))
    //     done();
    // }

/* función para actualizar cambios automáticamente */
function dev() {
    watch('src/scss/**/*.scss', css);
}

function imagenes(done) {
    src('src/img/**/*')
        .pipe(imagemin({ optimizationLevel: 3 }))
        .pipe(dest('build/img'));
    done();
}

// Definir una tarea default
const defaultTask = series(css, dev);

export { css, dev, imagenes, defaultTask as default };
// exports.build = series(cssbuil);

/* para inicializar este codigo escribir en terminal npx gulp y enter */

