const gulp = require('gulp');
const eslint = require('gulp-eslint');
const connect = require('gulp-connect');
const path = require('path');
const injectPartials = require('gulp-inject-partials');
const i18n = require('gulp-i18n-localize');
const hb = require('gulp-hb');
const data = require('gulp-data');
const sass = require('gulp-sass')(require('node-sass'));
const gutil = require('gulp-util');
const gcmq = require('gulp-group-css-media-queries');
const gulpJuice = require('@akzhan/gulp-juice');
const juice = require('juice');
const del = require('del');
const stripComments = require('gulp-strip-comments');
const remove = require('gulp-email-remove-unused-css');
const replace = require('gulp-replace');
const extReplace = require('gulp-ext-replace');
const formatHtml = require('gulp-format-html');

module.exports = {
  gulp,
  eslint,
  connect,
  path,
  injectPartials,
  i18n,
  hb,
  data,
  sass,
  gutil,
  gcmq,
  gulpJuice,
  del,
  stripComments,
  remove,
  replace,
  extReplace,
  juice,
  formatHtml,
};
