/**
 * Shared UI component factories for CampusVerse dashboard.
 *
 * Each function returns an HTML string. Compose them together to build
 * screens declaratively from data, eliminating repeated markup.
 */

const UI = (() => {
  /* ─── Status Badge ──────────────────────────────────────── */

  function statusBadge(text, variant) {
    const cls = variant ? `status ${variant}` : "status";
    return `<span class="${cls}">${text}</span>`;
  }

  /* ─── Metric Card ───────────────────────────────────────── */

  function metricCard({ label, value, trend, icon, trendStyle }) {
    const trendAttr = trendStyle ? ` style="color:var(--${trendStyle})"` : "";
    const trendCls = trendStyle ? "trend" : "";
    return `<article class="card metric"><div><small>${label}</small><strong>${value}</strong><span class="${trendCls}"${trendAttr}>${trend}</span></div><div class="icon">${icon}</div></article>`;
  }

  function metricRow(metrics, cols) {
    const colsClass = cols ? `cols-${cols}` : "cols-4";
    return `<div class="grid ${colsClass}">${metrics.map(metricCard).join("")}</div>`;
  }

  /* ─── Section Head ──────────────────────────────────────── */

  function sectionHead(title, description, actionsHtml) {
    const descHtml = description ? `<p>${description}</p>` : "";
    const right = actionsHtml || "";
    return `<div class="section-head"><div><h3>${title}</h3>${descHtml}</div>${right}</div>`;
  }

  /* ─── Bar Chart ─────────────────────────────────────────── */

  function barGroup(primaryHeight, secondaryHeight, label) {
    return `<div class="bar-group"><div class="bar" style="height:${primaryHeight}"></div><div class="bar secondary" style="height:${secondaryHeight}"></div><div class="bar-label">${label}</div></div>`;
  }

  function barChart(groups, opts) {
    const height = (opts && opts.height) || "270px";
    const cols = (opts && opts.cols) || groups.length;
    return `<div class="chart" style="height:${height}; grid-template-columns:repeat(${cols}, 1fr);">${groups.map(g => barGroup(g[0], g[1], g[2])).join("")}</div>`;
  }

  function legend(items) {
    return `<div class="legend">${items.map(([label, dotClass]) => `<span><i class="dot${dotClass ? " " + dotClass : ""}"></i>${label}</span>`).join("")}</div>`;
  }

  /* ─── List Item ─────────────────────────────────────────── */

  function listItem(title, description, statusText, statusVariant) {
    return `<div class="list-item"><div><strong>${title}</strong><p>${description}</p></div>${statusBadge(statusText, statusVariant)}</div>`;
  }

  function list(items) {
    return `<div class="list">${items.join("")}</div>`;
  }

  /* ─── Mini Stat ─────────────────────────────────────────── */

  function miniStat(label, value) {
    return `<div class="mini-stat"><span>${label}</span><strong>${value}</strong></div>`;
  }

  function miniStats(items) {
    return `<div class="mini-stats">${items.map(([l, v]) => miniStat(l, v)).join("")}</div>`;
  }

  /* ─── Meta Info ─────────────────────────────────────────── */

  function metaItem(label, value) {
    return `<div class="meta"><span>${label}</span><strong>${value}</strong></div>`;
  }

  function metaGrid(items) {
    return `<div class="meta-grid">${items.map(([l, v]) => metaItem(l, v)).join("")}</div>`;
  }

  /* ─── Workflow Steps ────────────────────────────────────── */

  function workflowStep(label, value, state) {
    const cls = state ? `step ${state}` : "step";
    return `<div class="${cls}"><span>${label}</span><strong>${value}</strong></div>`;
  }

  function workflow(steps) {
    return `<div class="workflow">${steps.map(s => workflowStep(s[0], s[1], s[2])).join("")}</div>`;
  }

  /* ─── Table ─────────────────────────────────────────────── */

  function dataTable(headers, rows) {
    const thead = `<thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>`;
    const tbody = `<tbody>${rows.map(row =>
      `<tr>${row.map((cell, i) => `<td data-label="${headers[i]}">${cell}</td>`).join("")}</tr>`
    ).join("")}</tbody>`;
    return `<table>${thead}${tbody}</table>`;
  }

  /* ─── Placeholder State (empty / loading) ───────────────── */

  function placeholderState(icon, title, description, actionHtml) {
    const btn = actionHtml || "";
    return `<div class="placeholder-state"><div class="big">${icon}</div><h3>${title}</h3><p>${description}</p>${btn}</div>`;
  }

  /* ─── Skeleton Loader ───────────────────────────────────── */

  function skeleton() {
    return `<div class="skeleton"><div></div><div></div><div></div></div>`;
  }

  /* ─── Progress Bar ──────────────────────────────────────── */

  function progressBar(percent) {
    return `<div class="progress"><i style="--w:${percent}"></i></div>`;
  }

  /* ─── Form Field ────────────────────────────────────────── */

  function formField(labelText, inputHtml, span2) {
    const cls = span2 ? ' class="span-2"' : "";
    return `<label${cls}>${labelText}${inputHtml}</label>`;
  }

  function formGrid(fields) {
    return `<div class="form-grid">${fields.join("")}</div>`;
  }

  /* ─── Tabs ──────────────────────────────────────────────── */

  function tabs(labels, activeIndex) {
    return `<div class="tabs">${labels.map((l, i) =>
      `<button class="tab${i === activeIndex ? " active" : ""}">${l}</button>`
    ).join("")}</div>`;
  }

  /* ─── Buttons ───────────────────────────────────────────── */

  function primaryBtn(label, screen) {
    const attr = screen ? ` data-screen="${screen}"` : "";
    return `<button class="primary-btn"${attr}>${label}</button>`;
  }

  function ghostBtn(label, screen) {
    const attr = screen ? ` data-screen="${screen}"` : "";
    return `<button class="ghost-btn"${attr}>${label}</button>`;
  }

  function chipBtn(label, active) {
    return `<button class="chip-btn${active ? " active" : ""}">${label}</button>`;
  }

  function filterBar(buttonsHtml, style) {
    const s = style ? ` style="${style}"` : "";
    return `<div class="filters"${s}>${buttonsHtml}</div>`;
  }

  /* ─── Task Card (kanban) ────────────────────────────────── */

  function taskCard(title, description, extra) {
    return `<div class="task-card"><strong>${title}</strong><p>${description}</p>${extra || ""}</div>`;
  }

  function kanbanColumn(heading, cardsHtml) {
    return `<div class="column"><h4>${heading}</h4>${cardsHtml}</div>`;
  }

  /* ─── Chat Bubble ───────────────────────────────────────── */

  function bubble(content, isUser) {
    return `<div class="bubble${isUser ? " user" : ""}">${content}</div>`;
  }

  /* ─── Approval Card ─────────────────────────────────────── */

  function approvalCard(title, description, statusText, statusVariant, actionsHtml) {
    return `<div class="approval-card"><div class="event-card-head"><div><h3>${title}</h3><p>${description}</p></div>${statusBadge(statusText, statusVariant)}</div>${filterBar(actionsHtml)}</div>`;
  }

  /* ─── Event Card ────────────────────────────────────────── */

  function eventCard(opts) {
    const head = `<div class="event-card-head"><div><span class="eyebrow">${opts.eyebrow}</span><h3>${opts.title}</h3></div>${statusBadge(opts.statusText, opts.statusVariant)}</div>`;
    const meta = opts.meta ? metaGrid(opts.meta) : "";
    const wf = opts.workflow ? workflow(opts.workflow) : "";
    const actions = opts.actions || "";
    return `<article class="card event-card">${head}${meta}${wf}${actions}</article>`;
  }

  /* ─── Card wrapper ──────────────────────────────────────── */

  function card(innerHtml, style) {
    const s = style ? ` style="${style}"` : "";
    return `<article class="card"${s}>${innerHtml}</article>`;
  }

  return {
    statusBadge,
    metricCard,
    metricRow,
    sectionHead,
    barGroup,
    barChart,
    legend,
    listItem,
    list,
    miniStat,
    miniStats,
    metaItem,
    metaGrid,
    workflowStep,
    workflow,
    dataTable,
    placeholderState,
    skeleton,
    progressBar,
    formField,
    formGrid,
    tabs,
    primaryBtn,
    ghostBtn,
    chipBtn,
    filterBar,
    taskCard,
    kanbanColumn,
    bubble,
    approvalCard,
    eventCard,
    card,
  };
})();
