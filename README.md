# 番茄时钟 Pomodoro Clock

一个功能完整的番茄工作法计时器，包含三个版本。

## 项目结构

```
├── *.html                    # 静态HTML原型（直接打开即可）
├── pomodoro-react/           # React固定数据版
├── pomodoro-react-localstorage/  # React + localStorage持久化版
├── pomodoro-react-api/       # React + 后端API版（完整版）
├── pomodoro-backend/         # Express后端服务
├── AI_PRD_DIALOG.md          # PRD生成对话记录
└── AI_PROTOTYPE_DIALOG.md    # 原型生成对话记录
```

## 快速开始

### 方式一：静态HTML版（最简单）

直接双击打开 `index.html` 即可使用，无需安装任何东西。

### 方式二：React localStorage版

```bash
cd pomodoro-react-localstorage
npm install
npm run dev
```

浏览器打开 `http://localhost:5173`，数据保存在浏览器本地。

### 方式三：完整版（前端 + 后端，支持多设备同步）

**1. 启动后端**

```bash
cd pomodoro-backend
npm install
node server.js
```

后端运行在 `http://localhost:4000`

**2. 启动前端**

```bash
cd pomodoro-react-api
npm install
npm run dev
```

浏览器打开 `http://localhost:5173`，注册账号后即可使用，数据保存在后端。

## 功能特性

- 番茄钟计时（工作/短休息/长休息）
- 任务管理（关联番茄记录）
- 标签分类
- 数据统计（日报/周报/月报）
- 目标设置
- 日历热力图
- 数据导出（PDF/图片/链接）
- 用户注册/登录（完整版）

## 技术栈

- 前端：React 18 + Vite + React Router v6
- 后端：Express.js + JWT认证 + JSON文件存储
