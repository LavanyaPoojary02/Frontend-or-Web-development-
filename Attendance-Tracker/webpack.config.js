const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
module.exports={
    entry:"./src/index.js",
    output:{
         filename:"bundle.js",
         path:path.resolve(__dirname,"dist"),
         clean:true
},
    module:{
        rules:[
            {
                test:/\.jsx?$/,
                type:"javascript/auto",
                exclude:/node_modules/,
                use:"babel-loader"

            },
                {
                    test:/\.css$/,
                    use:["style-loader","css-loader"]
                },
        ]
    },
    plugins:[
        new HtmlWebpackPlugin({
            template:"./public/index.html"
        })
    ],
    resolve:{
        extensions:[".js",".jsx"]
    },
    devServer:{
        port:8081,
        open:true,
    }
};
