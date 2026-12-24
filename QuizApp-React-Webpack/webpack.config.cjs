const path=require("path");
const HtmlWebPackPlugin=require("html-webpack-plugin");

module.exports={
    entry: "./src/index.js",
    output:{
        path:path.resolve(__dirname,"dist"),
        filename:"bundle.js",
    },
    module:{
        rules:[
            {
                test:/\.(js|jsx)$/,
                exclude:/node_modules/,
                use:"babel-loader"
            },
            {
                test:/\.css$/,
                use:["style-loader","css-loader"]
            }
        ]
    },
    resolve:{
        extensions:[".js",".jsx"]
    },
    plugins:[
        new HtmlWebPackPlugin({
            template: "./public/index.html"
        })
    ],
    devServer:{
        port:8081,
        open:true
    }
};