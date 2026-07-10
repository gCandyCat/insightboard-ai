# Backend Basics

这是学习后端基础的项目笔记。所有后端知识尽量结合 InsightBoard AI 项目理解。

---

## 什么是 API？

API 是前端和后端沟通的接口。

在本项目中：

```txt
前端页面
  ↓ fetch()
后端 API
  ↓ 查询数据 / 调用 AI / 保存数据库
数据库或 AI 服务
  ↓
后端 API 返回 JSON
  ↓
前端渲染页面
```

示例：

```txt
当前 Agent Lab：
POST /api/agent/run

后续产品化：
GET /api/datasets
POST /api/datasets/upload
POST /api/dashboards
```

---

## HTTP 方法

| 方法 | 含义 | 本项目示例 |
|---|---|---|
| GET | 获取数据 | 获取数据集列表 |
| POST | 创建数据 | 上传 CSV、生成图表 |
| PATCH | 局部更新 | 修改图表标题 |
| DELETE | 删除数据 | 删除图表 |

---

## 常见状态码

| 状态码 | 含义 |
|---|---|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未登录 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 500 | 服务端错误 |

---

## 环境变量

敏感信息不能写死在代码里。

当前 Agent Lab 使用：

```env
OPENAI_API_KEY=
```

后续接入 Supabase 时再增加：

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

注意：

- `NEXT_PUBLIC_*` 会暴露给浏览器；
- `OPENAI_API_KEY` 不能暴露给浏览器；
- `SUPABASE_SERVICE_ROLE_KEY` 不能暴露给浏览器。

---

## 数据库基础

后续产品化阶段会用到：

- table：表；
- row：行；
- column：字段；
- primary key：主键；
- foreign key：外键；
- JSONB：Postgres 的 JSON 字段；
- select / insert / update / delete；
- group by / order by。

示例 SQL：

```sql
select * from datasets;

select chart_type, count(*)
from charts
group by chart_type;

select *
from charts
order by created_at desc
limit 10;
```

---

## 文件上传（后续产品化）

CSV 上传流程：

```txt
用户选择 CSV
  ↓
前端 FormData
  ↓
POST /api/datasets/upload
  ↓
后端解析文件
  ↓
推断字段类型
  ↓
保存数据集信息
```

需要注意：

- 限制文件大小；
- 校验文件类型；
- 处理空文件；
- 处理列名缺失；
- 处理解析失败。

---

## AI 后端安全边界

- AI 不能直接执行 SQL；
- AI 不能直接生成可执行代码；
- AI 只能返回结构化计划；
- 后端必须校验字段；
- API Key 只能在服务端使用。
