import { readFileSync } from 'fs';
import { resolve as _resolve } from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import HtmlWebpackBannerPlugin from '@potcfdk/html-webpack-banner-plugin';

export default env => ({
	mode: 'production',
	entry: './src/index.js',
	output: {
		filename: 'main.js',
		path: _resolve(import.meta.dirname, 'dist'),
	},
	module: {
		rules: [
			{
				test: /\.css$/,
				use: [
					'style-loader',
					'css-loader'
				],
			},
			{
				test: /\.html$/,
				loader: 'html-loader'
			},
			{
				test: /\.(png|svg|jpg|gif)$/,
				type: 'asset/resource'
			}
		]
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: 'src/index.html',
			minify: {
				collapseWhitespace: true
			}
		}),
		new HtmlWebpackBannerPlugin({
			banner: Array.from(readFileSync('src/index.html').toString().matchAll(/<!\-\-(([^]|[\r\n])*?)\-\->/g)).filter(c => c[1].match(/Copyright/))[0][1]
		})
	],
	resolve: {
		alias: {
			jquery: "jquery/slim",
			'jquery-ui': 'jquery-ui/ui/widgets',
			'jquery-ui-css': 'jquery-ui/../../themes/base',
			jqueryui: false
		}
	}
});
