---
title: 何祥鹏
position: AI 应用开发实习生
education: 重庆移通学院 · 计算机科学与技术
personal: 男 · 22 岁 · 重庆 · 中共党员
phone: '13036528276'
email: m13036528276@163.com
description: 专注于 Java / Rust 后端工程与大语言模型应用开发。曾在苏州纵苇科技担任 AI 应用开发实习生，落地基于 LangChain4j 与 RAG 的 BOM 智能校验助手；并在多端业务与企业级研发平台中积累了从后端架构、并发控制到 AI 全链路交互的实战经验。
---

## 技能特长

::section{.resume-skills}
:::section{.resume-skill-card.is-featured}
### AI 应用开发

掌握 RAG 检索增强生成系统架构与向量库落地实践；熟悉 LangChain 工作流编排与 Prompt 工程优化；具备大模型智能助手全链路开发能力。

::::resume-stack{compact}
---
highlight:
  - RAG
  - LangChain
  - Prompt Engineering
items:
  - RAG
  - LangChain
  - Prompt Engineering
  - 向量数据库
---
::::
:::

:::section{.resume-skill-card}
### 后端开发

熟练掌握 Spring Boot、Spring Cloud 微服务架构与 MyBatis 持久层框架，具备高并发 RESTful API 设计、分布式锁与事务优化经验；深入理解 MySQL 索引优化、慢查询调优，熟悉 Redis 多级缓存、RabbitMQ 异步解耦方案。

::::resume-stack{compact}
---
highlight:
  - Spring Boot
  - Spring Cloud
  - Redis
items:
  - Spring Boot
  - Spring Cloud
  - MyBatis
  - MySQL
  - Redis
  - RabbitMQ
  - RESTful API
---
::::
:::

:::section{.resume-skill-card}
### 工程化能力

熟练使用 Git、Maven 进行项目版本管理与构建部署；熟悉团队 Code Review 协作规范与开发流程；了解 Docker 容器化部署与 Nginx 反向代理；熟练使用 Cursor、Claude Code 等 AI 工具辅助研发提效。

::::resume-stack{compact}
---
items:
  - Git
  - Maven
  - Docker
  - Nginx
  - Cursor
  - Claude Code
  - Code Review
---
::::
:::

:::section{.resume-skill-card}
### 前端技术

熟悉 Vue3、React 前端框架与 Element UI 组件库；了解 HTML5/CSS/JavaScript 前端基础与页面性能优化；熟悉 HTTP/HTTPS 网络协议与前后端联调。

::::resume-stack{compact}
---
items:
  - Vue 3
  - React
  - Element UI
  - HTML5 / CSS / JS
  - HTTP / HTTPS
---
::::
:::
::

## 实习经历

::section{.resume-internship}
### 苏州纵苇科技有限公司

2026.06 — 2026.10 · AI 应用开发实习生

- **产品主数据与 BOM 模块迭代**　承接 ERP 产品域核心模块的开发优化，覆盖产品主数据建档、多级物料清单（BOM）搭建、版本生命周期管控、工程变更（ECN）生效全业务场景；按「申请 - 规则校验 - 审批流转 - 生效 - 跨模块同步」闭环处理需求，联动库存、生产、采购三域数据自动同步，沉淀标准化校验规则 32 条，主数据准确率提升至 99.2%。
- **生产工单物料需求拆解**　打通产品模块与生产工单的数据链路，基于产品 BOM 层级自动拆解生成工单物料需求清单，支持按批次、按工单维度领料核算；实现完工入库时的产品规格一致性校验，拦截异常入库单据，生产错料发生率下降 35%。
- **AI 辅助 BOM 合规审查工具**　基于 LangChain4j 搭建 BOM 智能校验助手，导入企业物料规范、行业设计标准构建知识库，通过 RAG 检索自动识别 BOM 中的物料错配、规格缺失、版本冲突问题，替代人工逐条核对，单份 BOM 审核时长缩短 60%。

:::resume-stack
---
label: 核心技术与业务
highlight:
  - LangChain4j
  - RAG
items:
  - LangChain4j
  - RAG
  - ERP
  - BOM
  - ECN
---
:::
::

## 项目经验

::section{.resume-project}
### 智兴乡村数字化平台

2026.08 — 2026.09 · 全流程开发

面向乡村振兴场景的数字化服务平台，覆盖景点导览、特产电商、产品溯源、社区论坛等 10 余个业务模块，配套 AI 智能助手解决乡村信息分散、推广渠道不足、产品销售触达效率低的问题，助力乡村文旅与农产品数字化升级。

- **后端架构与鉴权**　负责景点导览、特产商城、订单支付、社区论坛等核心模块的后端架构设计与开发，基于 Spring Boot 3 + MyBatis-Plus 输出标准化 RESTful API；搭配 Spring Security + JWT 实现统一身份鉴权，结合 Redis 优化高频查询接口。
- **三阶段 RAG 助手**　基于 LangChain4j + Qdrant 实现 AI 智能助手，搭建「文档分块向量化 → 混合相似度召回 → LLM 生成应答」三阶段检索流程；设计检索降级策略，向量库异常时自动切换关键词检索兜底，保障服务可用性。
- **全栈搭建与部署**　借助 AI 工具快速搭建 Vue 用户端与 React 管理后台核心页面，完成前后端联调；编写 Docker Compose + Nginx 配置，实现多服务容器化一键部署与反向代理。

:::resume-stack
---
label: 技术栈
highlight:
  - LangChain4j
  - Qdrant
  - Spring Boot 3
items:
  - Vue 3
  - Axios
  - React 19
  - Spring Boot 3
  - MyBatis-Plus
  - MySQL
  - Redis
  - Spring Security
  - JWT
  - LangChain4j
  - Qdrant
  - Docker
  - Nginx
---
:::
::

::section{.resume-project}
### AI 智能语音面试助手

2026.07 — 2026.08 · 全流程开发

面向企业招聘场景的智能化面试工具，打通语音交互与大模型问答完整链路，替代传统文字面试模式，实现自动化多轮专业面试与能力评估，提升招聘端面试效率，降低人力组织成本。

- **全链路 AI 交互系统搭建**　独立承接 AI 面试语音助手后端开发，打通「语音实时转写 → 面试意图识别 → RAG 知识库匹配 → LLM 结构化应答 → 语音合成输出」完整交互闭环，支持多轮面试上下文继承与专业知识精准召回。
- **Agent 工作流与成本优化**　基于 Prompt Engineering 设计分层指令模板，落地「规则前置校验 + LLM 兜底推理」双轨执行策略，常规高频问题走规则毫秒级响应，有效降低 LLM 调用成本与接口响应延迟。
- **工程化交付与上线保障**　完成全场景业务测试与异常边界处理，配合业务线完成系统上线与后续迭代；基于 Docker 实现服务容器化部署，保障面试服务高可用与稳定运行。

:::resume-stack
---
label: 技术栈
highlight:
  - LangChain4j
  - ChromaDB
  - WebSocket
  - SSE
items:
  - Spring Boot
  - LangChain4j
  - ChromaDB
  - Redis
  - WebSocket
  - SSE
  - 语音转写 / 合成 API
  - Docker
---
:::
::

::section{.resume-project}
### 企业ERP产品数据管理平台

2026.07 — 2026.09 · 产品管理模块开发

面向制造企业的研发人力协同管理平台，产品研发模块覆盖 IPD 集成产品开发全生命周期，包含 7 大主阶段、33 个工作域、8 个评审门、100+ 任务包、309 条执行项，解决传统研发流程版本混乱、跨部门协同低效、数据追溯困难的痛点，为生产、采购、质量等业务域提供统一的研发数据支撑。

- **后端 DDD 分层架构落地**　独立负责 PD 模块后端全量开发，采用 `api/application/domain/infra/ports` 五层架构，domain 层以纯函数实现状态机与编译期常量注册表，零框架依赖；累计完成 20.6 万行 Rust 代码，覆盖 260 个 Axum 路由、198 个 OpenAPI 端点、127 张业务数据表。
- **并发与一致性体系设计**　落地「乐观锁 CAS + 行级悲观锁 + 固定锁序」三层并发控制策略，适配单聚合编辑、跨聚合不变量等不同场景；实现 Outbox 事务性通知模式，配合 `dedupe_key` 幂等约束与 `cancellation_key` 撤销机制，保障业务数据与通知的最终一致性。
- **前端工程化与交互实现**　独立完成 PD 模块前端开发，基于 React 19 + TypeScript 自研状态管理与请求治理体系，实现 GET 在途去重、stale 响应丢弃、权限三层消费链；完成 5.6 万行前端代码，覆盖项目中心、问题中心、模板编辑器等 7 个子域。

:::resume-stack
---
label: 技术栈
highlight:
  - Rust
  - Axum
  - PostgreSQL 17
  - React 19
items:
  - Rust
  - Axum
  - SQLx
  - PostgreSQL 17
  - React 19
  - TypeScript
  - Vite
  - Tailwind CSS
  - Docker
---
:::
::

## 荣誉证书

::section{.resume-honors}
- **2025.11** 第六届全国大学生算法设计与编程挑战赛铜奖。
- **2025.10** 重庆移通学院第九届程序设计大赛三等奖。
- **2025.10** 重庆移通学院荣耀完满奖学金。
- **2025.09** 重庆移通学院优秀学生一等奖学金。
- **2025.09** 成功申请智兴乡村数字化平台软件著作权。
::

## 自我评价

::section{.resume-summary}
- **团队协作**　具备多角色协同开发经验，熟练使用 Git 做分支管理与多人协作；实习期间独立承接模块交付，按迭代计划与前后端、测试对齐接口节点，保障功能平稳上线迭代；校内担任技术主管期间牵头任务拆解与进度同步。
- **项目实践**　拥有企业实习 + 在校项目共三段完整开发经历，覆盖需求拆解到部署上线全流程；具备问题闭环排查能力，注重代码规范与系统稳定性，主导的 AI 辅助审核模块实现单份业务审核时长缩短 60%。
- **学习能力**　技术落地能力强，两周内自学 RAG 技术栈并完成 AI 智能助手功能落地；善用 AI 工具辅助研发提效，可快速承接陌生技术栈的开发任务。
::
