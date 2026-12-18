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
          ]
        },
			],
		}),
	],
});
