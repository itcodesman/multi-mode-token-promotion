# ModelHub API 文档（Markdown 源文件）

> 本文件为 Readme 4.1「API 文档 Markdown 源文件」交付物。  
> 页面渲染见 [pages/docs.html](../pages/docs.html)。

## 快速开始

三步完成接入：注册获取 API Key → 选择模型 → 发起第一个请求。Base URL 兼容 OpenAI 格式。

```
https://api.modelhub.com/v1
```

```bash
curl https://api.modelhub.com/v1/chat/completions \
  -H "Authorization: Bearer $MODELHUB_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"claude-4-opus","messages":[{"role":"user","content":"Hello"}]}'
```

## 认证方式

所有请求通过 Bearer Token 认证。**API Key 仅在服务端使用**，切勿暴露在前端代码中。

```
Authorization: Bearer YOUR_API_KEY
```

## 请求 / 响应示例

请求体与 OpenAI Chat Completions 一致，`model` 字段填写平台模型 ID。

**请求**

```json
POST /v1/chat/completions
{
  "model": "claude-4-opus",
  "messages": [{"role": "user", "content": "你好"}],
  "temperature": 0.7,
  "stream": false
}
```

**响应**

```json
{
  "id": "chatcmpl-abc123",
  "model": "claude-4-opus",
  "choices": [{
    "message": {"role": "assistant", "content": "你好！有什么可以帮你？"},
    "finish_reason": "stop"
  }],
  "usage": {"prompt_tokens": 9, "completion_tokens": 12, "total_tokens": 21}
}
```

## 错误码字典

| Code | Type | 说明 |
| :--- | :--- | :--- |
| 400 | Bad Request | 请求体格式错误或缺少必填参数 |
| 401 | Unauthorized | API Key 无效或缺失 |
| 403 | Forbidden | 无该模型/区域访问权限，或 IP 不在白名单 |
| 404 | Not Found | 模型 ID 不存在 |
| 429 | Too Many Requests | 超出 RPM / TPM 速率限制 |
| 500 | Internal Error | 服务内部错误，请重试或联系支持 |
| 503 | Service Unavailable | 上游渠道暂不可用，智能路由将自动切换 |

## 速率限制

| 套餐 | RPM | TPM | 配额 |
| :--- | :--- | :--- | :--- |
| 个人版 | 60 | 60K | 按量计费 |
| 团队版 | 600 | 600K | 包含基础额度 |
| 企业版 | 自定义 | 自定义 | 专属配额 + 优先级 |

## 计费规则

按输入 / 输出 Token 分别计价，单位为元 / 百万 Token（¥/M）。智能路由在保证 SLA 的前提下自动选择最优成本渠道。

- 实时用量与成本在控制台看板可查
- 支持按部门 / 项目出账单与财务对账
- 企业版支持预付额度与账期结算
