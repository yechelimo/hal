## 1. Architecture Design
```mermaid
graph TD
  A[用户] --> B[浏览器]
  B --> C[静态页面]
  C --> D[HTML/CSS/JavaScript]
  C --> E[Tailwind CSS]
```

## 2. Technology Description
- Frontend: 纯静态HTML + CSS + JavaScript
- CSS Framework: Tailwind CSS
- 构建工具: 无需构建工具，直接部署静态文件
- 部署平台: Cloudflare Pages

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，展示个人信息和课程列表 |
| /courses/python-basics | Python基础课程详情页 |
| /courses/data-analysis | 数据分析技术课程详情页 |
| /courses/data-collection | 数据采集与处理课程详情页 |
| /courses/supply-chain | 供应链数据分析课程详情页 |
| /courses/database | 数据库原理与应用课程详情页 |

## 4. API Definitions
- 不适用，本项目为纯静态页面，无后端API

## 5. Server Architecture Diagram
- 不适用，本项目为纯静态页面，无后端服务

## 6. Data Model
- 不适用，本项目为纯静态页面，无数据库

## 7. File Structure
```
/
├── index.html          # 首页
├── styles.css          # 全局样式
├── script.js           # 全局脚本
└── courses/            # 课程详情页目录
    ├── python-basics.html
    ├── data-analysis.html
    ├── data-collection.html
    ├── supply-chain.html
    └── database.html
```

## 8. Implementation Notes
- 使用Tailwind CSS实现响应式设计
- 采用卡片式布局展示课程信息
- 确保页面在不同设备上都能良好显示
- 为后续课程内容补充预留空间
- 优化页面加载速度和用户体验