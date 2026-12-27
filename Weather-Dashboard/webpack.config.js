const HtmlWebpackPlugin = require("html-webpack-plugin");
const path=require("path");
module.exports={
    entry:"./src/index.js",
    mode: "development",
    output:
        {
         filename: "bundle.js",
         path: path.resolve(__dirname, "dist")
        },
   module:{
         rules:[
            {
            test:/\.(js|jsx)$/,
            type: "javascript/auto",
            exclude:path.resolve(__dirname,"node_modules"),
            use: { loader: "babel-loader" }
            },
         ]
},
plugins:[
    new HtmlWebpackPlugin({
        template:"./public/index.html",
    })

],
devServer:{
    port:8081,
}
}