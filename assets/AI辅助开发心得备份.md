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
  --font-size-cover-school: 15pt;
  --font-size-cover-english: 10pt;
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
  --space-cover-info-before: 105px;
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
  --cover-logo-width: 118px;
  --cover-table-width: 76%;
  --cover-label-width: 34%;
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
.cover-school-cn {
  font-size: var(--font-size-cover-school);
  letter-spacing: var(--letter-space-cover);
  margin: var(--space-0) var(--space-0) var(--space-cover-school-gap);
}
.cover-school-en { color: var(--color-muted); font-size: var(--font-size-cover-english); margin: var(--space-0); }
.cover-logo { margin: var(--space-cover-logo-before) var(--space-0) var(--space-cover-logo-after); width: var(--cover-logo-width); }
.cover-type { color: var(--color-heading); font-size: var(--font-size-cover-label); margin: var(--space-0); }
.cover-title {
  color: var(--color-heading);
  font-size: var(--font-size-cover-title);
  font-weight: 700;
  letter-spacing: var(--letter-space-cover);
  margin: var(--space-cover-title-before) var(--space-0) var(--space-cover-title-after);
}
.cover-subtitle { color: var(--color-text); font-size: var(--font-size-cover-subtitle); font-weight: 400; margin: var(--space-0); }
.cover-description { color: var(--color-muted); font-size: var(--font-size-cover-info); margin: var(--space-cover-subtitle-after) var(--space-0) var(--space-0); }
.cover-spacer { height: var(--space-cover-info-before); }
.cover-info {
  font-size: var(--font-size-cover-info);
  line-height: var(--line-height-body);
  margin: var(--space-0);
  text-align: left;
  width: var(--cover-table-width);
}
.cover-info td:first-child { width: var(--cover-label-width); }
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

@page { margin: 20mm; }
@media print {
  body { font-size: var(--font-size-print); line-height: var(--line-height-print); }
  .cover { min-height: var(--space-0); }
  h1, h2, h3 { break-after: avoid; }
  tr { break-inside: avoid; }
  .screen-only { display: none; }
}
</style>

<div class="cover">
  <p class="cover-school-cn">西 北 工 业 大 学</p>
  <p class="cover-school-en">NORTHWESTERN POLYTECHNICAL UNIVERSITY</p>
  <img class="cover-logo" src="./assets/西北工业大学校徽.png" alt="西北工业大学校徽">
  <p class="cover-type">课程考核报告 · 文档三</p>
  <h1 class="cover-title">智造产品协同云枢</h1>
  <p class="cover-subtitle">AI 辅助软件开发过程与心得</p>
  <p class="cover-description">面向产品 BOM 与工程变更管理的课程原型</p>
  <div class="cover-spacer"></div>
  <table class="cover-info">
    <tr><td>课程名称</td><td>产品数据管理导论</td></tr>
    <tr><td>专业</td><td>智能制造技术</td></tr>
    <tr><td>学院</td><td>机电学院</td></tr>
    <tr><td>学号</td><td>2026261806</td></tr>
    <tr><td>姓名</td><td>刘嘉诚</td></tr>
    <tr><td>提交日期</td><td>2026年11月14日</td></tr>
  </table>
  <p class="cover-footer">西安 · 西北工业大学</p>
</div>
## 文档信息

| 文档属性 | 内容                                                    |
| :------- | :------------------------------------------------------ |
| 文档编号 | PLM-AI-001                                              |
| 文档版本 | V1.0                                                    |
| 文档状态 | 课程项目报告                                              |
| 项目名称 | 智造产品协同云枢                                        |
| 编写日期 | 2026 年 11 月 14 日                                     |

> **课程考核文档 3 / 3**
> 本文依据本次项目协作和已进行的原型验证整理。

### 修订记录

| 版本 |    日期    | 修订内容                                           |
| :--- | :--------: | :------------------------------------------------- |
| V1.0 | 2026-11-14 | 根据本次协作过程和已完成验证整理项目案例与反思框架 |

## 摘要

本项目使用 AI 编程助手辅助完成选题收敛、需求拆分、浏览器原型实现、文档撰写和验证清单整理。项目最终选择 PLM 中的产品主数据、单层 BOM 与简化工程变更作为课程演示范围，交付单文件浏览器应用及配套文档。协作过程表明，AI 能加快原型起草和信息整理，但业务范围、实现真实性、测试结果和最终提交内容仍需要开发者判断与核验。

## 1. 项目背景与开发目标

课程要求从 AI 软件开发项目或研发案例总结中选择相应方向，完成需求分析文档、软件设计文档、AI 开发心得和可运行软件。项目选用“智造产品协同云枢”，面向智能制造专业背景，展示产品与 BOM 信息以及工程变更状态的基础关系。

开发目标不是构建完整企业级 PLM，而是在有限范围内交付一条可运行、可讲解的业务流程，并使文档描述与实际代码保持一致。

## 2. AI 工具与人机协作边界

开发期间使用 VS Code 中的 AI 编程助手进行对话式需求整理、代码生成与修订、文档撰写和检查清单生成。具体模型名称、调用次数及工具内部参数应以实际工具界面或使用记录为准；本报告不推测未显示的信息。

| 参与方            | 适合承担的工作                                                           | 不应替代的责任                                                 |
| :---------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------- |
| AI 编程助手       | 提供方案草稿、生成原型代码、补充边界检查、整理文档结构                   | 不能替开发者决定企业真实业务制度，不能保证代码正确或测试已通过 |
| 项目开发者 | 确认课程要求、选择范围、理解和检查代码、运行软件 | 对最终提交的真实性、准确性和合规性负责 |

## 3. 开发过程记录

| 阶段            | 目标与输入                                         | AI 辅助输出/工作                                                                  | 核验与决策                                                                                     |
| :-------------- | :------------------------------------------------- | :-------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| 1. 理解考核要求 | 根据课程要求图片判断交付物及软件方向               | 整理出软件、需求分析、设计说明和开发心得等交付项                                  | 将范围限制在可演示的软件和三份文档                                 |
| 2. 选题与裁剪   | 在 PLM、ERP、MES、APS 等方向中选择与专业相关的主题 | 提出产品/BOM 与工程变更为适合单文件原型的范围                                     | 明确不实现企业级 PLM、账号、多人协同或真实审批                                                 |
| 3. 原型实现     | 需要无需安装依赖、可本地运行的应用                 | 生成 HTML、CSS、JavaScript 单文件应用；包含概览、产品/BOM、变更、存储和导出等功能 | 在浏览器打开运行；结合实际代码修正必填空白校验、导出提示等细节                                 |
| 4. 交互验证     | 核验核心操作是否端到端工作                         | 协助设计/执行浏览器交互验证                                                       | 已观察到新增 BOM、创建并批准变更、刷新后数据保留；另验证空格必填项被拒绝，并恢复了初始演示数据 |
| 5. 命名与文档   | 需要统一项目名称和文件入口                         | 将项目命名为“智造产品协同云枢”，更新界面标题及 HTML 文件名                      | 对照实际文件和实现，重新编写需求、设计、心得文档           |

## 4. 提示词与输出的使用方式

| 任务               | 提示词意图概述                               | 使用 AI 输出时采取的处理                                         |
| :----------------- | :------------------------------------------- | :--------------------------------------------------------------- |
| 软件选题与实现     | 根据课程要求图片，协助完成软件选择与开放工作 | 先确定 PLM 产品/BOM 与工程变更范围，再检查实现是否确实有对应操作 |
| 项目解释与适配评估 | 说明软件用途，并评估是否覆盖考核要求         | 明确原型能力范围及课程考核的交付材料组成       |
| 产品命名           | 为软件取一个与功能相符的名称                 | 选择“智造产品协同云枢”，并同步应用标题、界面与文档             |
| 文档标准化         | 对三份文档详细规范撰写并符合项目实际         | 以源代码为事实依据，分别组织需求、设计和开发过程/反思内容        |

## 5. 生成式 AI 对本项目的实际帮助

### 5.1 提高从想法到原型的速度

对课程方向进行范围拆分后，AI 辅助生成了页面结构、演示数据、表单、状态标签、页面渲染和浏览器本地保存等代码骨架。相较于从空白文件逐项搭建，这有助于更快形成可供检查的运行版本。

### 5.2 协助发现需求与实现之间的落差

在整理功能和验收口径时，将“产品”“BOM”“变更单”分解为可操作项目，并明确批准不自动修改 BOM、数据只在本地存储、JSON 仅导出而不导入等限制。这使文档能够避免把未实现的企业级能力写成已有功能。

### 5.3 支持快速迭代

当项目名称和 HTML 文件名调整后，AI 协助同步界面、入口和文档引用；当检查出空格必填项的边界问题时，进一步完善相应校验。该过程体现了 AI 输出适合被检查和迭代，而不应被当成不可变的最终答案。

## 6. 局限、风险与人工复核

1. **业务合理性：** AI 可以提出常见的变更流程，但无法仅凭课程题目判断真实企业的审批权限、质量体系或配置管理制度。本项目中的批准/驳回只是状态演示。
2. **功能边界：** 单层 BOM、无产品版本升版、无导入、无账号和无服务器是当前实现的真实边界；文档不能因语言润色而夸大能力。
3. **代码正确性：** 代码能够生成或通过语法解析，不等于每个交互都正确。重复编号、驳回分支、删除取消、导出文件内容、窄屏等场景仍需要按计划逐项验证。
4. **持久化风险：** `localStorage` 受浏览器配置和用户清理行为影响，写入失败可能导致刷新后数据不一致或丢失；不适合存储敏感数据。
5. **文档规范：** 生成式 AI 可辅助整理报告结构与措辞，文档内容仍需与项目实现及课程要求保持一致。

## 7. 验证记录

### 7.1 已完成验证

| 验证内容            | 结果 | 说明                                                       |
| :------------------ | :--- | :--------------------------------------------------------- |
| 应用打开            | 通过 | 在集成浏览器打开本地 HTML，概览及样例正常显示              |
| BOM 新增            | 通过 | 新增一条演示物料后可在 BOM 中查看                          |
| 变更创建与批准      | 通过 | 新建工程变更单并执行批准，界面状态更新                     |
| 刷新后保存          | 通过 | 刷新页面后，刚才创建的物料和变更仍可见                     |
| 空格必填值校验      | 通过 | 产品编号、名称输入空格后被拒绝，并显示提示                 |
| JavaScript 语法检查 | 通过 | 使用 Node.js 对 HTML 内嵌脚本进行语法解析                  |
| 演示数据恢复        | 通过 | 恢复后概览回到 3 个产品、9 条 BOM 行、2 张变更单的初始状态 |

### 7.2 补充测试用例

- 使用重复产品编号（含大小写变化）验证去重。
- 使用重复 BOM 物料编号验证产品范围内去重。
- 测试 BOM 删除确认框的“取消”和“确认”两个分支。
- 创建并驳回一张变更单，确认终态不再显示处理按钮。
- 下载并打开 JSON，检查其结构与当前应用数据一致。
- 在课程现场使用的浏览器和屏幕尺寸下检查布局与本地存储。

## 8. 项目体会

本项目让我关注到，AI 辅助开发的关键不只是“让 AI 生成代码”，而是把问题定义清楚、缩小可交付范围，再持续检查生成结果是否满足真实需求。PLM 涉及的业务面很广；如果一开始就试图实现完整产品生命周期、复杂审批和多系统集成，课程原型容易变成无法验证的大而全方案。

我认为本次最有价值的环节是理解需求并向 AI 提出需求，原因是好的输入才能产生好的输出。在开发过程中，我实际发现并修正的问题是输出文本的格式问题。如果重新开展项目，我会在初始提需求的阶段投入更多时间，并通过 AI 自我验证的方式改进验证。
