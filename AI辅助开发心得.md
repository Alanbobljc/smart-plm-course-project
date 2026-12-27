<style>
:root {
  --color-text: #222222;
  --color-heading: #0D2E5F;
  --color-link: #0056B3;
  --color-muted: #666666;
  --color-border: #D0D0D0;
  --color-th-bg: #EEF2F7;
  --color-code-bg: #F5F5F5;
  --font-sans: "Microsoft YaHei", "PingFang SC", "Source Han Sans SC", "Noto Sans CJK SC", sans-serif;
  --font-mono: "JetBrains Mono", "Cascadia Code", "Consolas", "Courier New", monospace;
  --font-size-cover-title: 26pt;
  --font-size-cover-subtitle: 18pt;
  --font-size-cover-school: 18pt;
  --font-size-cover-english: 9pt;
  --font-size-cover-label: 12pt;
  --font-size-cover-info: 11pt;
  --font-size-h1: 16pt;
  --font-size-h2: 14pt;
  --font-size-h3: 12pt;
  --font-size-body: 11pt;
  --font-size-table: 10pt;
  --font-size-small: 9pt;
  --font-size-code: 10pt;
  --font-size-print: 10.5pt;
  --line-height-body: 1.65;
  --line-height-print: 1.5;
  --space-0: 0;
  --space-list-item: 0.3em;
  --space-paragraph: 0.6em;
  --space-h1-before: 1.5em;
  --space-h1-after: 0.8em;
  --space-h2-before: 1.2em;
  --space-h2-after: 0.6em;
  --space-h3-before: 1em;
  --space-h3-after: 0.5em;
  --space-list-indent: 2em;
  --space-cover-block: 40px;
  --space-cover-inline: 28px;
  --space-cover-school-gap: 6px;
  --space-cover-logo-before: 28px;
  --space-cover-logo-after: 20px;
  --space-cover-title-before: 42px;
  --space-cover-title-after: 12px;
  --space-cover-subtitle-after: 16px;
  --space-cover-info-before: 72px;
  --space-cover-footer-before: 55px;
  --space-table-cell-block: 6px;
  --space-table-cell-inline: 10px;
  --space-code-block: 10px;
  --space-code-inline: 12px;
  --space-quote-inline: 12px;
  --space-cover-rule: 1px;
  --space-quote-rule: 3px;
  --letter-space-cover: 2px;
  --radius-code: 4px;
  --cover-logo-width: 148px;
  --cover-info-width: 76%;
  --cover-info-label-width: 26%;
  --space-cover-brand-gap: 18px;
  --space-cover-header-offset: -30px;
  --space-cover-first-header-offset: -80px;
  --letter-space-cover-english: 1px;
  --cover-min-height: 100vh;
}

body {
  color: var(--color-text);
  font-family: var(--font-sans);
  font-size: var(--font-size-body);
  line-height: var(--line-height-body);
  text-align: left;
}

h1, h2, h3, h4, h5, h6 {
  color: var(--color-heading);
  font-family: var(--font-sans);
  break-after: avoid;
}

h1 { font-size: var(--font-size-h1); font-weight: 700; margin: var(--space-h1-before) 0 var(--space-h1-after); }
h2 { font-size: var(--font-size-h2); font-weight: 700; margin: var(--space-h2-before) 0 var(--space-h2-after); }
h3 { font-size: var(--font-size-h3); font-weight: 700; margin: var(--space-h3-before) 0 var(--space-h3-after); }
p { margin: var(--space-0) var(--space-0) var(--space-paragraph); text-align: left; }
ul, ol { padding-left: var(--space-list-indent); }
li { margin-bottom: var(--space-list-item); }
a { color: var(--color-link); }
small, figcaption, .caption { color: var(--color-muted); font-size: var(--font-size-small); }

table {
  border-collapse: collapse;
  font-size: var(--font-size-table);
  margin: var(--space-paragraph) var(--space-0);
  width: 100%;
}
th, td {
  border: var(--space-cover-rule) solid var(--color-border);
  padding: var(--space-table-cell-block) var(--space-table-cell-inline);
  text-align: left;
  vertical-align: top;
}
th { background: var(--color-th-bg); font-weight: 700; }
tr { break-inside: avoid; }

code, pre {
  font-family: var(--font-mono);
  font-size: var(--font-size-code);
}
pre {
  background: var(--color-code-bg);
  border-radius: var(--radius-code);
  overflow-x: auto;
  padding: var(--space-code-block) var(--space-code-inline);
}
blockquote {
  border-left: var(--space-quote-rule) solid var(--color-border);
  color: var(--color-muted);
  margin: var(--space-paragraph) var(--space-0);
  padding-left: var(--space-quote-inline);
}

.cover {
  align-items: center;
  break-after: page;
  display: flex;
  flex-direction: column;
  min-height: var(--cover-min-height);
  page-break-after: always;
  padding: var(--space-cover-block) var(--space-cover-inline);
  text-align: center;
}
.cover-brand {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: var(--space-cover-brand-gap);
  margin: var(--space-cover-logo-before) var(--space-0) var(--space-cover-logo-after);
  width: 100%;
}
.cover-brand-name { text-align: center; }
.cover-school-cn {
  color: var(--color-heading);
  font-size: var(--font-size-cover-school);
  font-weight: 700;
  letter-spacing: var(--letter-space-cover);
  margin: var(--space-0) var(--space-0) var(--space-cover-school-gap);
  white-space: nowrap;
}
.cover-school-en {
  color: var(--color-muted);
  font-size: var(--font-size-cover-english);
  font-weight: 600;
  letter-spacing: var(--letter-space-cover-english);
  margin: var(--space-0);
  white-space: nowrap;
}
.cover-logo { display: block; margin: var(--space-0); width: var(--cover-logo-width); }
.cover-type { color: var(--color-heading); font-size: var(--font-size-cover-label); font-weight: 600; margin: var(--space-0); }
.cover-title {
  color: var(--color-heading);
  font-size: var(--font-size-cover-title);
  font-weight: 700;
  letter-spacing: var(--letter-space-cover);
  margin: var(--space-cover-title-before) var(--space-0) var(--space-cover-title-after);
}
.cover-subtitle { color: var(--color-heading); font-size: var(--font-size-cover-subtitle); font-weight: 400; margin: var(--space-0); }
.cover-description { color: var(--color-muted); font-size: var(--font-size-cover-info); margin: var(--space-cover-subtitle-after) var(--space-0) var(--space-0); }
.cover-spacer { height: var(--space-cover-info-before); }
.cover-info {
  display: flex;
  flex-direction: column;
  font-size: var(--font-size-cover-info);
  line-height: var(--line-height-body);
  margin: var(--space-0);
  text-align: left;
  width: var(--cover-info-width);
}
.cover-info-row {
  align-items: end;
  border-bottom: var(--space-cover-rule) solid var(--color-border);
  column-gap: var(--space-list-item);
  display: grid;
  grid-template-columns: var(--cover-info-label-width) minmax(0, 1fr);
  min-height: var(--font-size-cover-info);
  padding: var(--space-list-item) var(--space-0);
}
.cover-info-row:last-child { border-bottom-color: var(--color-heading); }
.cover-info-label { color: var(--color-muted); font-weight: 600; }
.cover-info-value { color: var(--color-text); font-weight: 400; }
.cover-footer { color: var(--color-muted); font-size: var(--font-size-small); margin: var(--space-cover-footer-before) var(--space-0) var(--space-0); }

.task-list-item { list-style: none; }
.task-list-item input[type="checkbox"] {
  appearance: none;
  border: var(--space-cover-rule) solid var(--color-border);
  display: inline-block;
  height: var(--font-size-body);
  margin: var(--space-0) var(--space-list-item) var(--space-0) var(--space-0);
  vertical-align: middle;
  width: var(--font-size-body);
}
.task-list-item input[type="checkbox"]:checked::after { content: "✓"; display: block; line-height: 1; text-align: center; }

@page { size: A4; margin: 20mm; }
@media print {
  body { font-size: var(--font-size-print); line-height: var(--line-height-print); }
  .cover { min-height: var(--space-0); padding: var(--space-0) var(--space-cover-inline) var(--space-cover-block); }
  .cover-brand { margin-top: var(--space-cover-header-offset); }
  .cover-first .cover-brand { margin-top: var(--space-cover-first-header-offset); }
  .cover-spacer { height: var(--space-0); }
  .cover-footer { margin-top: var(--space-0); }
  h1, h2, h3 { break-after: avoid; }
  tr { break-inside: avoid; }
  .screen-only { display: none; }
}
</style>

<div class="cover cover-first">
  <div class="cover-brand">
  <div class="cover-brand-name">
    <p class="cover-school-cn">西北工业大学</p>
    <p class="cover-school-en">NORTHWESTERN POLYTECHNICAL UNIVERSITY</p>
  </div>
  <img class="cover-logo" src="./assets/西北工业大学校徽.png" alt="西北工业大学校徽">
</div>
<p class="cover-type">课程考核报告 · 文档三</p>
<h1 class="cover-title">智造产品协同云枢</h1>
<p class="cover-subtitle">AI 辅助软件开发过程与心得</p>
<p class="cover-description">面向产品 BOM 与工程变更管理的课程原型</p>
<div class="cover-spacer"></div>
<div class="cover-info">
  <div class="cover-info-row"><span class="cover-info-label">课程名称</span><span class="cover-info-value">产品数据管理导论</span></div>
  <div class="cover-info-row"><span class="cover-info-label">专业</span><span class="cover-info-value">智能制造技术</span></div>
  <div class="cover-info-row"><span class="cover-info-label">学院</span><span class="cover-info-value">机电学院</span></div>
  <div class="cover-info-row"><span class="cover-info-label">学号</span><span class="cover-info-value">2026261806</span></div>
  <div class="cover-info-row"><span class="cover-info-label">姓名</span><span class="cover-info-value">刘嘉诚</span></div>
  <div class="cover-info-row"><span class="cover-info-label">提交日期</span><span class="cover-info-value">2026年11月14日</span></div>
</div>
  <p class="cover-footer">西安 · 西北工业大学</p>
</div>
## 文档信息

| 文档属性 | 内容                                                    |
| :------- | :------------------------------------------------------ |
| 文档编号 | PLM-AI-001                                              |
| 文档版本 | V2.0 |
| 文档状态 | 课程项目报告                                              |
| 项目名称 | 智造产品协同云枢                                        |
| 编写日期 | 2026 年 11 月 14 日                                     |

> **课程考核文档 3 / 3**
> 本文依据本次项目协作和已进行的原型验证整理。

### 修订记录

| 版本 |    日期    | 修订内容                                           |
| :--- | :--------: | :------------------------------------------------- |
| V1.0 | 2026-11-14 | 根据本次协作过程和已完成验证整理项目案例与反思框架 |
| V1.1 | 2026-11-14 | 记录 BOM CSV 导入/导出、打印与工程变更直接影响范围提示的迭代 |
| V2.0 | 2026-12-27 | 合并协作过程与案例章节，补充安装包发布、验证及总结 |

## 摘要

本项目使用 VS Code 中的 AI 编程助手完成课程选题讨论、浏览器原型生成、业务边界修订、Windows 打包和报告整理。通过必填值检查、BOM CSV 整批导入和桌面交付三个实例，本文回顾需求如何转成可验证的行为，以及开发者如何用运行结果判断 AI 输出的适用范围。项目交付物包括可运行应用、三份课程文档和合订本。

## 1. 选题与协作方式

课程允许围绕 PLM、ERP、MES 或 APS 的相关模块完成应用开发。本项目选择 PLM 中的产品、单层 BOM 和工程变更，原因是这三类对象在较小数据范围内也能形成完整演示。以智能装配工作站为例，可以先查看组成物料，再创建关于视觉相机的调整记录，最后观察评审状态与材料使用提示。选题时先确定可在课程现场操作的任务，再明确企业审批、版本追溯和多级装配留待后续研究。

协作采取反复确认的方式。首先把课程要求提供给 AI，请它整理所需交付件、提出候选业务范围，再依据课程主题和可演示性确定范围。随后以「输入对象、允许的操作、预期结果」描述功能，使用 AI 生成页面结构、样例数据和校验方案。代码形成后，通过实际打开应用、对照源代码和查看导出文件，核对实现是否符合要求。开发者负责选题、业务取舍和最终提交，AI 参与起草、修订与验证辅助。模型和调用量以实际工具记录为准，本文依据现有项目材料呈现协作情况。

需求确认时还需要同时想清楚正常和异常两条路径。比如要求「变更单支持批准和驳回」时，除了说明按钮和状态，还应指定终态是否可以再次处理，以及批准后产品与物料表应如何呈现。把这些条件交给 AI 后，开发者可沿一个样例同时检查界面、存储和报告表述，减少只核对界面菜单而遗漏业务结果的情况。

## 2. 从原型到发布的迭代过程

| 阶段 | 需要解决的问题 | 产出与核验 |
| :--- | :--- | :--- |
| 需求收敛 | 如何把 PLM 概念转为可演示的功能 | 确定以产品和一层 BOM 为结构主线，以变更状态作为流程主线 |
| 浏览器原型 | 如何降低首次运行的准备成本 | 生成 HTML、CSS 和原生 JavaScript 单文件应用，用浏览器操作核对样例、BOM 和变更 |
| V1.1 业务补充 | 如何交换一组物料并说明其直接使用情况 | 加入 CSV 整批导入、导出、打印与编号匹配，利用有效及失败样例核对结果 |
| V2.0 桌面交付 | 如何让使用者下载后像普通软件一样启动 | 复用浏览器页面，增加 Electron 桌面入口，构建并发布 Windows 安装包 |
| 报告修订 | 如何降低章节碎片化和新旧描述的落差 | 按主要业务与验证过程重组报告，对照已发布的桌面版更新内容与合订本 |

**案例一：表单必填规则。** 早期核对时，产品编号与名称仅靠界面提示难以解释何为有效内容。将验收条件写成「去除首尾空格后仍有内容」，再用只输入空格的方式提交，可以同时检查错误提示和产品数量。这个例子说明，提示给 AI 时应写清输入与观察点，例如「提交全空格编号后，应提示错误且产品数不变」，这比单独要求「优化校验」更便于核对结果。这里的指令表达是对任务意图的概述。

**案例二：CSV 按批处理。** 如果一边读取一边写入，第二行报错时第一行可能已经加入 BOM。因此开发时把结果定义为「合法文件整体追加，失败文件保留原清单」，再设计临时数组和编号集合。测试中依次使用有效记录、包含重复编号的文件和用量低于 0.001 的文件，分别核对行数和页面提示。针对用料分析，另在两个产品里准备同一编号，检查结果是否显示两个产品与两条 BOM 行。这些可观察结果帮助把「支持导入」和「提供影响提示」细化成可以复核的开发成果。

**案例三：从 HTML 到 Windows 应用。** 用户希望获得可下载的软件，因此桌面入口继续加载已有 HTML，沿用产品和 BOM 逻辑。构建过程中 Electron 下载曾遇到连接超时，改用镜像取得相同版本的运行包，并用 npm 包记录的 SHA-256 校验值核对文件，再继续打包。v2.0 发布时同步修改应用显示版本和项目文档，GitHub Releases 托管安装包。这个环节体现了运行验证和交付验证的不同关注点，应用能打开只是其中一步，还要检查安装包、发布标签和公开下载地址相互匹配。

## 3. 验证结果与适用边界

| 验证环节 | 已记录的结果 | 进一步检查 |
| :--- | :--- | :--- |
| 浏览器主流程 | 页面能显示样例，新增 BOM 和创建并批准变更后可观察界面变化，刷新后仍可见新增数据 | 补齐驳回、删除确认与取消等分支 |
| 浏览器文件交换 | 有效 CSV 可追加一条记录，重复编号及过小用量整批拒绝，导出字段与 BOM 一致 | 补测不同的错误列数、引号组合及数量精度 |
| 打印和物料提示 | 浏览器打印媒体下显示 BOM、隐藏导航与按钮，两个产品中的同一编号得到 2 个产品、2 行 | 用课程现场设备核对分页和实际输出 |
| Windows v2.0 打包版 | 验证启动、录入产品和变更、CSV 导入导出及 JSON 下载，关闭后重开仍读到测试记录 | 核对旧版覆盖安装与不同设备的表现 |
| GitHub 交付 | `v2.0` 标签发布，安装包下载地址可访问，发布附件的文件校验值与本地一致 | 版本更新时重复核对标签、文件名和同一版本文档 |

浏览器测试记录覆盖本地运行，本地保存依赖所用环境的存储。桌面测试采用独立数据目录，可以确认正常关闭重开时保留记录，对覆盖升级、清理本地数据、存储配额耗尽等情况需要另外验证。JSON 导出验证的是文件下载与状态留存，完整恢复是另一项业务需求。批准和驳回当前用于展示状态流转，真实企业的人员角色、意见留存及物料变更生效需单独验证。

## 4. 项目体会与后续改进

我认为本次最有价值的环节是理解需求并把它说清楚。项目初期，单说「实现 PLM 管理」很难判断 AI 给出的内容是否符合课程目标。将任务改成「围绕选中的产品检查一层 BOM，并观察批准操作是否只改变变更状态」后，验收时可以同时看表格与变更记录，把两个现象分开核对。写需求的过程也迫使我理解产品、物料行和变更单之间的关系，这比堆叠更多操作入口更能体现课程学习内容。

在开发过程中，我实际发现并修正的问题有输出文本的格式问题。它让我意识到，可交付成果包括程序和给评审者阅读的报告。原报告把背景、目标、用户、术语和验收拆成了太多短节，有些已验证内容也散在不同位置。此次改版把背景与范围合并，把典型业务与规则并写，用验证表说明观察结果，再同步合订本目录，使读者可以顺着一条产品场景阅读需求、设计和协作过程。

如果重新开展项目，我会更早明确功能范围、报告格式和通过标准，并留下用于验证的输入文件、预期界面变化与实际结果。可以让 AI 先列出正向和异常用例，再结合软件操作与文件内容人工复核。同一功能升级后也要重跑关键流程。后续扩展可先补齐存储失败、打印和升级验证，再考虑历史 BOM 快照及多级结构，每次迭代都应保留足以解释结果的记录。
