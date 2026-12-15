# 全时空世界地图

[打开全时空世界地图](https://linqian-2000.github.io/world-map-atlas/) · [前 1 世纪](https://linqian-2000.github.io/world-map-atlas/#c/-1) · [前 4 世纪](https://linqian-2000.github.io/world-map-atlas/#c/-4) · [商鞅](https://linqian-2000.github.io/world-map-atlas/#p/90)

手机和电脑均可使用。选日期或世纪，在逐年查阅区切换年份，点政体轮廓或名称查看资料。可直接搜索人名、组织和事件。

当前收录 758 位人物、1,420 件纪事和 32 件馆藏实物。104 幅分期疆域图按时间段展示，史料覆盖密度因地区和年代而异。

公元前卷。本轮校核样本为公元前 400—301 年及公元前 100—1 年。收录范围为公元前 3400 年至前 1 年。首页默认显示公元前 1 世纪，时间搜索中的无符号数字按公元前解释。单击政体名称或轮廓可在同一栏阅读现有资料。图示面积是参考年份的近似值。遗址分期与单年纪事分开列出。

公元前 1 世纪补入罗马内战集团的合并轮廓，按年检查政体分期。侧栏所列收录时段不等于全部存续年代。标注为代表地的地点不表示人物每一年的真实位置。对照组与历史上的直接联系分开显示。

## 数据与许可

- 历史疆域依据 [Aligned Cliopatria v1.2](https://github.com/ucmerced-giscenter/cliopatria/releases/tag/v1.2-dev)。Andrew Tollefson 绘制原始分期图，Bennett 等整理为 [Cliopatria](https://doi.org/10.1038/s41597-025-04516-9)，Erin Mutch 与 UC Merced GIS Center 处理对齐、勘误与概化。上游为 [Seshat](https://github.com/Seshat-Global-History-Databank/cliopatria)。按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用，选取公元前的政体分期，简化边界，汇总面积，补充中文名称和代表地点。边界仅供学习参考。
- 地形、海岸、水系使用 [Natural Earth](https://www.naturalearthdata.com/) 公共领域数据，仅作地理参照。题字使用 Ma Shan Zheng 字体子集，见 [OFL](LICENSES/OFL.txt)。
- 现有记录的文献与图片资料归各自权利人所有，页面下方的版权声明不改变第三方许可。史料来源按条目列出，读者可在资料栏查阅。

- 人名与实体标识参考 [Wikidata](https://www.wikidata.org/)（结构化数据 CC0）。年号及部分纪事据[《汉书》诸帝纪](https://zh.wikisource.org/wiki/漢書)核对。按条列示出处与约年说明。

- 前 4 世纪对照表按《史记》卷十五《六国年表》列示，纪年有异说时优先看条目注释。继业者控制区取自同版本图源中的统治者记录。示意范围不代表独立国家。
- 实物图来自[克利夫兰艺术博物馆开放馆藏](https://www.clevelandart.org/open-access-api)，遵循 CC0，编号与馆方条目链接附在每件作品详情中。器物只按断代并列展示，不算入事件数。
- 专题按先后顺序编排，跨地区同年对读没有因果含义。编号为本卷内索引。新补历史人物按见载期、在位期或可考活动期筛选，并非每人都有可靠生卒年。

## 部署与本地预览

GitHub Actions 在 main 分支更新后执行 `python3 assemble.py`，将生成的 `_site` 发布到 GitHub Pages。页面使用相对路径，可从仓库子目录访问。部署过程仅依赖 Python 标准库。

下载仓库后在根目录执行 `python3 assemble.py` 和 `python3 -m http.server 8000 --bind 127.0.0.1 --directory _site`，即可在本机浏览。首页、样式、交互逻辑和疆域索引保存在仓库根目录。资源按用途分包存放在 `packs/`，重新打包时需同步更新组装脚本中的校验值。
