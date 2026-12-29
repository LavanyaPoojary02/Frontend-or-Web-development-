const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
module.exports={
    entry:"./src/index.js",
    output:{
        filename:"bundle.js",
        path: path.resolve(__dirname, "dist")
    },
    module:{
        rules:[
            {
                 test:/\.[jt]sx?$/,
                 exclude:/node_modules/,
                 type: "javascript/auto",
                 use: {
                       loader: "babel-loader"
                  }
                },
        {
           test:/\.css$/,
           use:["style-loader","css-loader"]
        },
        ]
    },
    plugins:[
        new HtmlWebpackPlugin({
        template: "./public/index.html"
})
    ],
    devServer:{
        port:8081
    },
    resolve:{
        extensions:[".js" ,".jsx" ]
},
}