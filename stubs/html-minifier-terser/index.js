// Pass-through stand-in, see package.json. html-webpack-plugin only uses this on the
// template shell; real pages are minified by SWC (future.faster.swcHtmlMinimizer).
exports.minify = async (html) => html;
