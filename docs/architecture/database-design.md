# Database Design

本文是 **后续产品化阶段** 的数据库设计草案。

当前 Agent Lab 使用内置 Mock 数据，不连接数据库、不接入 Supabase、不做登录或持久化。只有在 Agent Lab 完成并进入 CSV 上传与保存仪表盘阶段后，才实施下面的设计。

计划使用 Supabase Postgres 保存业务记录，使用 Supabase Storage 保存原始 CSV。

---

## 核心业务对象

```txt
User
  └── Dataset
        ├── DatasetColumn
        ├── Chart
        └── Dashboard
              └── Chart
```

产品化初期可以暂不做登录，但表结构保留 `user_id`，方便后续接 Supabase Auth。

---

## datasets

存用户上传的数据集。

```sql
create table datasets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null,
  file_url text,
  row_count integer default 0,
  schema_json jsonb not null,
  sample_rows jsonb,
  created_at timestamptz default now()
);
```

字段说明：

| 字段 | 说明 |
|---|---|
| id | 数据集 ID |
| user_id | 所属用户，产品化初期可为空 |
| name | 数据集名称 |
| file_url | CSV 文件地址 |
| row_count | 行数 |
| schema_json | 字段结构 |
| sample_rows | 示例数据 |
| created_at | 创建时间 |

---

## charts

存 AI 生成的图表。

```sql
create table charts (
  id uuid primary key default gen_random_uuid(),
  dataset_id uuid references datasets(id) on delete cascade,
  dashboard_id uuid,
  title text not null,
  chart_type text not null,
  query_config jsonb not null,
  chart_option jsonb not null,
  ai_explanation text,
  created_at timestamptz default now()
);
```

字段说明：

| 字段 | 说明 |
|---|---|
| dataset_id | 图表基于哪个数据集 |
| dashboard_id | 图表属于哪个仪表盘 |
| chart_type | line / bar / pie / kpi / table |
| query_config | 聚合配置 / chart plan |
| chart_option | ECharts option |
| ai_explanation | AI 解释 |

---

## dashboards

存用户保存的仪表盘。

```sql
create table dashboards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  dataset_id uuid references datasets(id) on delete cascade,
  name text not null,
  description text,
  layout_json jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

字段说明：

| 字段 | 说明 |
|---|---|
| user_id | 所属用户，产品化初期可为空 |
| dataset_id | 基于哪个数据集生成 |
| name | 仪表盘名称 |
| description | 描述 |
| layout_json | 仪表盘布局 |

---

## messages

存用户和 AI 的对话记录。

```sql
create table messages (
  id uuid primary key default gen_random_uuid(),
  dataset_id uuid references datasets(id) on delete cascade,
  role text not null,
  content text not null,
  metadata jsonb,
  created_at timestamptz default now()
);
```

---

## 产品化阶段注意事项

- 不让 AI 直接执行任意 SQL；
- 所有查询都由后端根据白名单字段生成；
- API Key 不进入前端；
- 后续接 Supabase Auth 后，需要补 RLS。
