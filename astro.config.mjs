import { defineConfig } from 'astro/config';

// 把 site 改成你的地址：
//   用户页:  https://<用户名>.github.io
//   项目页:  https://<用户名>.github.io/<仓库名>
//   自定义域名: https://your-domain.com
export default defineConfig({
  // 本地预览先用合法占位；连上 GitHub 后改成你的真实地址
  site: 'https://r0oup1iao.github.io',
  // 如果是「项目仓库」（仓库名不是 <用户名>.github.io），取消下面注释并改成你的仓库名
  // base: '/<仓库名>',
});
