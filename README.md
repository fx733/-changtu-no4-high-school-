# 昌图县第四高级中学网站

一个仿高校官网风格设计的学校网站静态站点，包含首页、学校概况、精英教师、校园风采、荣誉成就、联系我们六个页面。

> 本项目为学校网站设计演示作品，非官方发布渠道。页面内容整理自昌图县人民政府等公开资料及学校公众号推文（2026级新高一班主任团队风采展）。

## 在线访问

部署后通过 GitHub Pages 访问：
`https://<用户名>.github.io/changtu-no4-high-school/`

## 页面结构

```
changtu-no4-high-school/
├── index.html          # 网站首页（轮播、数据统计、新闻动态）
├── about.html          # 学校概况（简介、一训三风、办学条件）
├── teachers.html       # 精英教师（2026级新高一班主任团队22人风采展）
├── campus.html         # 校园风采（活动报道、校园掠影）
├── honors.html         # 荣誉成就（荣誉一览表）
├── contact.html        # 联系我们
└── assets/
    ├── css/style.css   # 全站样式（响应式设计）
    ├── js/main.js      # 首页轮播脚本
    └── img/            # 校徽及配图
```

## 本地预览

```bash
cd changtu-no4-high-school
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 技术栈

- 纯 HTML5 / CSS3 / JavaScript，无任何框架依赖
- 响应式布局，适配移动端
- 原生 JS 轮播组件

## 数据来源

- 学校概况、荣誉数据：昌图县人民政府官网学校信息公开页
- 教师团队：学校微信公众号《聚力育新苗 笃行向未来——昌图县第四高级中学2026年新高一班主任团队风采展》
