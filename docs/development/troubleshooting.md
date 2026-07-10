# Troubleshooting

记录项目开发过程中的报错、原因和解决方案。

---

## pnpm dev 被 PowerShell 执行策略拦截

### 现象

PowerShell 提示无法加载 pnpm.ps1，因为系统禁止运行脚本。

### 原因

Windows PowerShell 执行策略限制脚本运行。

### 解决

```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

或者临时用：

```bash
pnpm.cmd dev
```

---

## OPENAI_API_KEY undefined

### 现象

调用 OpenAI 接口时报环境变量不存在。

### 原因

`.env.local` 没有配置，或 Vercel 线上环境变量没配置。

### 解决

本地 `.env.local`：

```env
OPENAI_API_KEY=your_api_key
```

Vercel：

```txt
Project Settings → Environment Variables → 添加 OPENAI_API_KEY
```

---

## Supabase 查询为空（后续产品化）

### 可能原因

- 表没有数据；
- 环境变量配置错误；
- RLS 开启后没有策略；
- 查询条件不匹配。

### 排查顺序

1. 在 Supabase Table Editor 看数据是否存在；
2. 检查 `.env.local`；
3. 检查是否使用了正确项目；
4. 检查 RLS；
5. 打印 API 返回错误。

---

## ECharts 在 Next.js 中报 window is not defined

### 原因

ECharts 依赖浏览器环境，不能直接在 Server Component 中初始化。

### 解决

图表组件需要使用 Client Component：

```tsx
"use client";
```

并在 `useEffect` 中初始化 ECharts。
