const webpack = require('webpack');

module.exports = {
  // Options for the dev server
  devServer: {
    port: 8080, // Change the port number if necessary
    open: true, // Open the browser after server has been started
  },
  // Configure webpack
  configureWebpack: {
    plugins: [
      // Automatically load jQuery instead of having to import or require them everywhere
      new webpack.ProvidePlugin({  
        $: 'jquery',
        jQuery: 'jquery',
        'window.jQuery': 'jquery',
      }),
    ],
  },
  // Other options...

  
};