// const { src, dest, watch } = require('gulp');
// //compilar CSS
// const sass = require('gulp-sass')(require('sass'));

// //IMAGENES
// const imagemin = require('gulp-imagemin');


// function css(done){
//     //identificar el archivo principal
//     src('src/scss/app.scss')
//     //compilar sass
//     .pipe(sass())
//     //exportar o guardar en una ubicación
//     .pipe(dest('build/css'));

//     done();
// }
// /* funcion para actualizar cambios automaticamente */
// function dev(){
//     watch('src/scss/**/*.scss', css);
// }

// function imagenes(done) {
//      src('src/img/**/*')
//      .pipe( imagemin({optimizationLevel: 3}))
//      .pipe(dest('build/img'));
//     done();
// }

// exports.css=css;
// exports.dev=dev;
// exports.imagenes = imagenes;

import { src, dest, watch, series } from 'gulp';
import gulpSass from 'gulp-sass';
import * as dartSass from 'sass';
import imagemin from 'gulp-imagemin';

// compilar CSS
const sass = gulpSass(dartSass);

function css(done) {
    // identificar el archivo principal
    src('src/scss/app.scss')
        // compilar sass
        .pipe(sass())
        // exportar o guardar en una ubicación
        .pipe(dest('build/css'));

    done();
}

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

/* para inicializar este codigo escribir en terminal gulp y enter */
