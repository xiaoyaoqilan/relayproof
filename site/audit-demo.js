const demoApis = [
  { name: "Chat Completions", path: "/chat/completions", sku: "gpt-4o", type: "主力模型" },
  { name: "Reasoning Route", path: "/chat/completions", sku: "deepseek-r1", type: "推理模型" },
  { name: "Claude Route", path: "/messages", sku: "claude-sonnet", type: "备用模型" },
  { name: "Embedding API", path: "/embeddings", sku: "text-embedding-large", type: "向量模型" },
  { name: "Tool Call API", path: "/chat/completions", sku: "tool-call-enabled", type: "工具调用" }
];

const $ = (id) => document.querySelector(id);

function renderDemoApis(results = {}) {
  const list = $("#demoApiList");
  list.innerHTML = "";
  demoApis.forEach((item, index) => {
    const result = results[index];
    const status = result ? (result.score >= 82 ? "PASS" : "REVIEW") : "Pending";
    const row = document.createElement("article");
    row.className = "demo-api-row";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <span>${item.sku} · ${item.path}</span>
      </div>
      <em>${item.type}</em>
      <b class="${status.toLowerCase()}">${result ? `${status} ${result.score}` : status}</b>
    `;
    list.appendChild(row);
  });
}

function updateSiteTitle() {
  $("#demoSiteTitle").textContent = $("#demoSiteName").value || "Example API Gateway";
}

function addDemoApi() {
  const n = demoApis.length + 1;
  demoApis.push({
    name: `Custom API ${n}`,
    path: `/custom/${n}`,
    sku: `custom-sku-${n}`,
    type: "自定义"
  });
  renderDemoApis();
}

function appendLog(text) {
  const log = $("#demoLog");
  const p = document.createElement("p");
  p.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
}

function setMetric(id, value) {
  document.querySelector(id).textContent = value;
}

function buildReport(scores, results) {
  const site = $("#demoSiteName").value || "Example API Gateway";
  const baseUrl = $("#demoBaseUrl").value || "https://api.example.com/v1";
  const status = scores.final >= 82 ? "PASS" : scores.final >= 70 ? "REVIEW" : "FAIL";
  const risk = scores.final >= 82 ? "LOW" : scores.final >= 70 ? "MEDIUM" : "HIGH";
  const rows = demoApis.map((api, index) => {
    const score = results[index]?.score || 0;
    return `| ${api.name} | ${api.sku} | ${score}/100 | ${score >= 82 ? "PASS" : "REVIEW"} |`;
  }).join("\n");

  return `# RelayProof Audit Report

Station: ${site}
Base URL: ${baseUrl}
Audit Type: ${$("#demoAuditType").value}
Status: ${status}
Risk Level: ${risk}
Final Score: ${scores.final}/100

## Dimension Scores

- Availability: ${scores.availability}/100
- SKU Stability: ${scores.sku}/100
- Proxy Transparency: ${scores.proxy}/100
- Prompt Safety: ${scores.prompt}/100

## API / SKU Results

| API | SKU | Score | Status |
| --- | --- | ---: | --- |
${rows}

## Delivery

- Public certification page: ${$("#demoOutput").value.includes("公开") ? "Yes" : "No"}
- Internal remediation report: Yes
- Report ID: RP-DEMO-2026-001
- Report Hash: sha256:8c7f4a...91ab

Note: This is a front-end demo. Real audit should run in a controlled local environment with a dedicated test key.`;
}

async function runFullAudit() {
  const stages = [
    "读取站点配置与 API 清单",
    "检测基础连通性与状态码",
    "检测错误响应与代理层特征",
    "检测 SSE 流式输出结构",
    "检测 Prompt 注入与泄漏风险",
    "检测 tool-call 与 JSON 输出稳定性",
    "执行同 SKU 多次采样",
    "计算 SKU 漂移与能力波动",
    "生成公开认证页与内部报告"
  ];

  $("#demoLog").innerHTML = "";
  $("#demoStatus").textContent = "Running";
  $("#demoScore").textContent = "--";
  $("#demoProgress").style.width = "0%";
  $("#demoPercent").textContent = "0%";
  $("#demoStage").textContent = "启动检测";
  renderDemoApis();

  const results = {};
  for (let i = 0; i < stages.length; i++) {
    await new Promise((resolve) => setTimeout(resolve, 460));
    const percent = Math.round(((i + 1) / stages.length) * 100);
    $("#demoProgress").style.width = `${percent}%`;
    $("#demoPercent").textContent = `${percent}%`;
    $("#demoStage").textContent = stages[i];
    appendLog(stages[i]);

    const apiIndex = Math.min(demoApis.length - 1, Math.floor((i / stages.length) * demoApis.length));
    if (!results[apiIndex]) {
      results[apiIndex] = { score: 78 + ((apiIndex * 9 + i * 4) % 18) };
      renderDemoApis(results);
    }
  }

  demoApis.forEach((_, index) => {
    if (!results[index]) results[index] = { score: 80 + ((index * 6) % 17) };
  });

  const scores = {
    availability: 92,
    sku: 84,
    proxy: 88,
    prompt: 90
  };
  scores.final = Math.round((scores.availability + scores.sku + scores.proxy + scores.prompt) / 4);

  renderDemoApis(results);
  $("#demoStatus").textContent = scores.final >= 82 ? "PASS" : "REVIEW";
  $("#demoScore").textContent = scores.final;
  setMetric("#mAvailability", scores.availability);
  setMetric("#mSku", scores.sku);
  setMetric("#mProxy", scores.proxy);
  setMetric("#mPrompt", scores.prompt);
  $("#demoReport").textContent = buildReport(scores, results);
  $("#demoStage").textContent = "检测完成";
  appendLog("检测完成，报告摘要已生成。");
}

$("#demoSiteName").addEventListener("input", updateSiteTitle);
$("#addDemoApi").addEventListener("click", addDemoApi);
$("#runFullAudit").addEventListener("click", runFullAudit);

renderDemoApis();
updateSiteTitle();
