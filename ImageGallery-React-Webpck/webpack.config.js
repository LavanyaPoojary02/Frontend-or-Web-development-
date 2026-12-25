const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
module.exports={
    entry: "./src/index.js",
    output: {
       filename: "bundle.js",
       path: path.resolve(__dirname, "dist")
},
module:{
    rules:[
        {
        test:/\.(js|jsx)$/,
        exclude:path.resolve(__dirname,"node_modules"),
        use:"babel-loader"
    }
    ]
},
plugins: [
    new HtmlWebpackPlugin({
        template:"./public/index.html"
    })
],
devServer:{
    port:8081,
}

}