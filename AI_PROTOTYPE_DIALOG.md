# AI对话策略：从 PRD 到可运行原型

以下记录了如何通过 AI 对话，将 PRD 文档转化为可运行的 React 原型应用。分为两部分：原始 HTML 版 Prompt，以及升级后的 React 版 Prompt。

> **前置文档**：本原型基于 [AI_PRD_DIALOG.md](./AI_PRD_DIALOG.md) 中的详细需求文档生成，该文档包含 **15页完整的产品功能拆解与交互逻辑**（含布局结构、组件清单、交互事件、数据绑定、全局交互规则），可作为前端开发的完整参照。

---

## 第一部分：HTML 原型生成 Prompt（原始版）

这是我第一次让 AI 根据 PRD 生成静态 HTML 原型时使用的 Prompt：

> 现在需要输出高保真的原型图，并确保这些原型界面可以直接用于开发：
>
> **1、用户体验分析**：先分析这个 App 的主要功能和用户需求，确定核心交互逻辑。
>
> **2、产品界面规划**：作为产品经理，定义关键界面，确保信息架构合理。
>
> **3、高保真 UI 设计**：作为 UI 设计师，设计贴近真实 iOS/Android 设计规范的界面，使用现代化的 UI 元素，使其具有良好的视觉体验。
>
> **4、HTML 原型实现**：使用 HTML + CSS 生成所有原型界面，并使用 FontAwesome 让界面更加精美、接近真实的 App 设计。拆分代码文件，保持结构清晰。
>
> **5**、每个界面应作为独立的 HTML 文件存放，例如 home.html、profile.html、settings.html 等。index.html 作为主入口，不直接写入所有界面的 HTML 代码，而是使用 iframe 的方式嵌入这些 HTML 片段，并将所有页面直接平铺展示在 index 页面中，而不是跳转链接。
>
> **真实感增强**：
> - 界面尺寸应模拟 iPhone 15 Pro，并让界面圆角化，使其更像真实的手机界面。
> - 添加顶部状态栏（模拟 iOS 状态栏），并包含 App 导航栏（类似 iOS 底部 Tab Bar）。
>
> 请按照以上要求生成完整的 HTML 代码，并确保其可用于实际开发。

### 对话效果

AI 的产出：

- 14 个独立的 `.html` 文件（home.html、calendar.html、statistics.html 等）
- 1 个 `index.html` 总览页（用 iframe 平铺所有页面，模拟手机外壳）
- 1 个 `styles.css` 全局样式文件
- 1 个 `PRD_TEMPLATE.md` 产品需求文档

**优点**：界面精美、结构完整、几小时内产出完整原型
**局限**：纯静态展示，计时器不动、数据写死、不能真正交互

---

## 第二部分：React 可运行原型 Prompt（升级版）

以下是适配 React 框架的升级版 Prompt，目标是产出 **能真正跑起来的可交互原型**，而不仅仅是静态图：

> 我已经有一份 PRD 和一套 HTML + CSS 静态原型（共 14 个页面），现在需要把它们改造成一个真正能运行的 React 应用。
>
> **技术选型**：
> - 使用 Vite 创建 React 项目
> - 使用 React Router v6（HashRouter）管理页面路由
> - 原来的 CSS 样式全部迁移，保持设计风格不变
>
> **请按以下要求生成代码**：
>
> **1、项目结构**
> ```
> src/
> ├── main.jsx            # 入口，挂载 HashRouter
> ├── App.jsx             # 路由配置 + 底部 Tab 导航（NavLink）
> ├── index.css           # 全局样式（从原有 styles.css 迁移）
> ├── useTimer.js         # 自定义 Hook：倒计时核心逻辑
> └── pages/
>     ├── Home.jsx        # 番茄钟主控台
>     ├── Calendar.jsx    # 日历视图
>     ├── Statistics.jsx  # 统计分析
>     ├── Profile.jsx     # 个人中心
>     ├── Settings.jsx    # 设置中心
>     ├── QuickRecord.jsx # 快速记录
>     ├── ...等 14 个页面
> ```
>
> **2、核心功能（必须真正能交互，不能只是静态展示）**
> - 番茄钟倒计时：用 useEffect + setInterval 实现，支持开始/暂停/重置
> - 圆形进度环：用 SVG circle + strokeDashoffset 实时更新
> - 模式切换：工作（25分钟）/ 短休息（5分钟）/ 长休息（15分钟）
> - 底部 Tab 导航：四个主 Tab（番茄钟/日历/统计/我的），用 NavLink 高亮当前页
> - 页面间跳转：所有按钮点击后能真正跳转到对应页面
> - 效率预估计算器：输入番茄数，算出预估完成时长
> - 标签管理：支持新增/删除标签 + 颜色选择器
> - 目标设置：滑块拖动调节每日/每周目标，实时更新进度百分比
> - 快速记录：输入文本、选标签、提交（带 Toast 反馈）
> - 任务关联：搜索过滤任务列表，点击选中/关联
> - 日历：动态生成月视图网格（当月 + 上月末尾 + 下月开头）
> - 设置：步进器调节时长、开关切换、子菜单跳转
>
> **3、设计要求**
> - 保留原有的 iPhone 15 Pro 尺寸（393x852px）和圆角手机外壳
> - 保留 iOS 风格状态栏（时间、信号、WiFi、电量图标）
> - 全部使用函数组件 + Hooks，不写 class 组件
> - 组件合理拆分：可复用的 UI 部分（如 StatCard、TabItem）提取为子组件
> - 状态管理使用 useState/useRef/useEffect，不引入 Redux
>
> **4、交互细节**
> - 按钮 hover/active 有视觉反馈
> - 开关切换有动画过渡
> - 标签选中态有明显区分
> - 日历当天高亮、有番茄记录的天显示底部红点
> - Toast 提示自动消失
>
> 请按照以上要求生成完整的 React 代码，每个页面一个文件，确保 npm install 后 npm run dev 可以直接跑起来。

### 对话效果

AI 的产出：

- 完整的 Vite + React 18 项目（含 package.json、vite.config.js）
- 14 个 `.jsx` 页面组件，每个都是真正可交互的
- 1 个自定义 `useTimer.js` Hook（倒计时核心逻辑）
- 1 个 `App.jsx` 路由入口 + 底部 Tab 导航
- 1 个 `index.css` 全局样式（约 900 行，从原 CSS 迁移并适配 React）
- `npm install && npm run dev` 即可在 `localhost:5173` 运行

**关键提升**：
- 计时器**真的在走**，圆形进度环**真的在转**
- 所有按钮**真的能跳转**，不是 href="#" 的空链接
- 表单**真的能输入和计算**
- 标签**真的能增删**
- 开发服务器**热更新**，改代码秒级生效

---

## 两份 Prompt 的对比

| 维度 | HTML 版 Prompt | React 版 Prompt |
|:---|:---|:---|
| 产出类型 | 静态原型（不能交互） | 可运行应用（真的能点能用） |
| 适用阶段 | 快速展示方案、对齐设计 | 验证交互逻辑、Demo 演示、MVP |
| 技术栈 | HTML + CSS + FontAwesome | Vite + React 18 + React Router |
| 核心要求 | 界面像真的一样 | 界面像真的 + 逻辑像真的一样 |
| 代码组织 | 一个页面一个 .html 文件 | 一个页面一个 .jsx 组件 |
| 交付产物 | 在浏览器打开 index.html 看 | npm run dev 启动本地服务器 |
| Prompt 重点 | 视觉还原度、iOS 风格 | 状态管理、路由、事件处理 |
| 生成耗时 | 几小时 | 几小时（与 HTML 版基本持平） |

---

## 复用指南

### 当你只有想法、没有 PRD 时

```
第一步：用「第一部分 Prompt」把想法 → PRD
第二步：用「第二部分 Prompt」把 PRD → React 应用
```

### 当你已有 PRD 和 HTML 原型时

```
直接用「第二部分 Prompt」把 HTML → React
（加上一句："我已经有 HTML 原型文件了，请直接参考它们的设计"）
```

### 当你的项目不是 React 时

把 Prompt 中的技术栈替换即可：
- Vue → "使用 Vite + Vue 3 + Vue Router + Composition API"
- 小程序 → "使用 Taro 框架 + React/Vue"
- Flutter → 对应的 Dart 代码

### 关键原则（适用于任何框架版 Prompt）

1. **明确列出每个页面的交互行为**——不说"实现计时器"，要说"用 useEffect + setInterval 实现，支持开始/暂停/重置"
2. **规定代码组织方式**——否则 AI 可能把所有代码写在一个文件里
3. **要求拆分组件**——避免一个页面 500 行
4. **强调"真的能跑"**——否则 AI 会偷懒只写结构、不写逻辑
5. **给一个验收标准**——如"npm run dev 可以直接跑起来"
