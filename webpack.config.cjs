const path = require('node:path');
const { UserscriptPlugin } = require('webpack-userscript');
const { getGreasyForkHeaders, getStandardHeaders } = require('./userscript.metadata.cjs');

const distPath = path.resolve(__dirname, 'dist');

const tsRule = {
  test: /\.ts$/,
  use: {
    loader: 'ts-loader',
    options: {
      compilerOptions: {
        noEmit: false,
      },
    },
  },
  exclude: /node_modules/,
};

const commonConfig = {
  target: 'web',
  entry: './src/index.ts',
  module: {
    rules: [tsRule],
  },
  resolve: {
    extensions: ['.ts', '.js', '.json'],
  },
};

const standardConfig = {
  ...commonConfig,
  name: 'standard',
  output: {
    path: distPath,
    filename: 'wtr-lab-uncensor.user.js',
    publicPath: 'http://localhost:8080/',
  },
  devServer: {
    static: {
      directory: distPath,
    },
    port: 8080,
    hot: true,
    liveReload: false,
  },
  plugins: [
    new UserscriptPlugin({
      headers: getStandardHeaders,
      proxyScript: {
        baseUrl: 'http://127.0.0.1:8080/',
        filename: '[basename].proxy.user.js',
        enable: true,
      },
    }),
  ],
};

const greasyForkConfig = {
  ...commonConfig,
  name: 'greasyfork',
  mode: 'development',
  devtool: false,
  output: {
    path: distPath,
    filename: 'wtr-lab-uncensor-greasyfork.user.js',
    publicPath: './',
  },
  optimization: {
    minimize: false,
    splitChunks: false,
  },
  plugins: [
    new UserscriptPlugin({
      headers: getGreasyForkHeaders,
      proxyScript: false,
    }),
  ],
  performance: {
    hints: 'warning',
    maxAssetSize: 1024 * 1024 * 2,
    maxEntrypointSize: 1024 * 1024 * 2,
  },
};

module.exports = [standardConfig, greasyForkConfig];
