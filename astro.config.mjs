// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'My Docs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: '基本',
					items: [
						{ label: '三角形をテクスチャに描く', slug: 'basics/triangle-to-texture' },
            { label: 'GPU上で計算を実行する', slug: 'basics/webgpu-simple-compute' },
					],
				},
        {
          label: 'シェーダへのデータ渡し',
          items: [
            { label: 'inter-stage変数 - 三角形の補完', slug: 'inter-stage/webgpu-inter-stage-variables-triangle' },
            { label: 'inter-stage変数 - @builtin(position)の仕組み', slug: 'inter-stage/webgpu-fragment-shader-builtin-position' },
            { label: 'ユニフォーム - 三角形の色を変える', slug: 'uniforms/webgpu-simple-triangle-uniforms' },
            { label: 'ユニフォーム - ランダムな複数の三角形01', slug: 'uniforms/webgpu-simple-triangle-uniforms-multiple' },
            { label: 'ユニフォーム - ランダムな複数の三角形02', slug: 'uniforms/webgpu-simple-triangle-uniforms-split' },
            { label: 'ストレージバッファ - ストレージバッファを使用したインスタンス化', slug: 'storage-buffer/webgpu-simple-triangle-storage-buffer-split' },
            { label: 'ストレージバッファ - 頂点データにストレージバッファを使用する', slug: 'storage-buffer/webgpu-storage-buffer-vertices' },
            { label: '頂点バッファ', slug: 'vertex-buffer/webgpu-vertex-buffers' },
            { label: '頂点バッファ - 頂点バッファを使用したインスタンス化', slug: 'vertex-buffer/webgpu-vertex-buffers-per-vertex-colors' },
            { label: 'テクスチャ - 補間を使用したテクスチャの描画', slug: 'texture/webgpu-simple-textured-quad-linear' },
            { label: 'テクスチャ - MinFilter', slug: 'texture/webgpu-simple-textured-quad-mipmapfilter' },
          ]
        },
			],
		}),
	],
});
