const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  devtool: "inline-source-map", // Helps you find bugs in your actual code, not the bundle
  devServer: {
    static: "./dist",
    watchFiles: ["./src/template.html"], // Auto-reloads when HTML changes
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/template.html", // Point this to your source HTML file
    }),
  ],
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource", // Handles images
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: "asset/resource", // Handles fonts
      },
    ],
  },
};
