# 墨庐 · 古风个人博客

一个纯静态的中文古风博客：宣纸底色、松烟字色、朱砂印章，带「秉烛夜读」夜间模式。

线上地址：<https://yutingting642.github.io/>

- 首页：首屏水墨山峦、落花、近作卡片、诗句横带、主人小传
- 文章：年表式目录
- 关于：小传、所好、联系方式
- 细节：阅读进度、回到卷首、RSS、sitemap、404、社交分享图

## 本地预览

无需构建，直接双击 `index.html` 即可；或用任意静态服务器：

```bash
python -m http.server 8000
```

然后访问 http://localhost:8000/ 。

## 目录

```
.
├─ index.html          首页
├─ archive.html        文章目录
├─ about.html          关于
├─ 404.html            自定义 404
├─ favicon.svg         印章图标
├─ feed.xml            RSS 订阅
├─ sitemap.xml         站点地图
├─ robots.txt
├─ posts/              文章
│  ├─ listening-to-rain.html
│  ├─ letter-from-the-mountain.html
│  ├─ brewing-tea.html
│  └─ old-bookstall.html
└─ assets/
   ├─ css/style.css
   ├─ js/main.js
   └─ img/og.png       分享卡片
```

## 改成你自己的

全站没有构建步骤，直接改 HTML 即可。

### 1. 站名与笔名

- 「墨庐」：出现在 `index.html` 的 `hero-title`、各处 `<title>`、页脚、`favicon.svg`。
- 「砚秋」：出现在首页诗笺印章、关于页、文章落款、`<meta name="author">`。

全局搜索替换即可。

### 2. 换一篇文章

复制 `posts/listening-to-rain.html`，改标题、正文、日期与上下篇链接；
再在 `archive.html` 和 `index.html` 的卡片区各加一条。`feed.xml` 与 `sitemap.xml` 也顺手补上。

### 3. 换颜色

`assets/css/style.css` 顶部 `:root` 里改：

| 变量 | 用途 |
| --- | --- |
| `--paper` | 宣纸底色 |
| `--ink` | 松烟字色 |
| `--cinnabar` | 朱砂（印章、强调） |
| `--gold` | 赭石（月亮、辅助） |

夜间模式在 `html[data-theme="dark"]` 中单独改。

### 4. 联系方式

「尺素」一栏已指向 GitHub 账号 `yutingting642`。如需加邮箱，在 `about.html` 的 `contact-list` 中补一行即可。

## 部署

本站已发布在 GitHub Pages。更新内容后：

```bash
git add -A
git commit -m "更新文章"
git push
```

GitHub Pages 会自动重新构建，约一分钟后生效。

## 许可

文字与样式归作者所有，谢绝转载。代码部分可自由取用。
