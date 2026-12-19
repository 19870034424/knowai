// 在各概念文档的 head 同步运行。内嵌时以主站当前主题为准，新窗口读取同一份偏好。
(() => {
  const root = document.documentElement;
  root.lang = "zh-CN";
  root.dataset.concept = document.currentScript.dataset.concept;
  const key = "knowai-leibox-theme";
  let host;
  try {
    if (parent !== window) host = parent.document.documentElement;
  } catch { /* 第三方嵌入时按独立页面处理 */ }

  function syncTheme() {
    let mode = host?.dataset.theme;
    try { mode ||= localStorage.getItem(key); } catch { /* 隐私模式 */ }
    if (mode !== "light" && mode !== "dark") {
      mode = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
  }
  syncTheme();
  // 宿主变色不一定触发 storage（例如存储被禁用）。离开文档时释放对宿主的观察。
  const observer = new MutationObserver(syncTheme);
  function connect() {
    if (host) observer.observe(host, { attributes: true, attributeFilter: ["data-theme"] });
    syncTheme();
  }
  if (host) {
    connect();
    addEventListener("pagehide", () => observer.disconnect());
  } else {
    addEventListener("storage", event => {
      if (!event.key || event.key === key) syncTheme();
    });
  }
  addEventListener("pageshow", connect);

  // 子站使用不同的列宽和 class。按标题所在列定位导读，避免改动示意图内部的左右关系。
  function prepareOpening() {
    const title = document.querySelector("#root h1");
    if (!title) return false;
    const lead = title.parentElement;
    const layout = lead.closest(".grid");
    lead.dataset.lead = "";
    if (layout && layout === lead.parentElement) layout.dataset.opening = "";
    const text = document.createTreeWalker(document.getElementById("root"), NodeFilter.SHOW_TEXT);
    for (let node = text.nextNode(); node; node = text.nextNode()) {
      if (!/右边|右侧/.test(node.data) || node.parentElement.closest("svg,code,pre")) continue;
      // 只改指向演示的操作提示。布局切换和横竖屏旋转无需重新写入文本。
      let next = node.data
        .replace("点一组关系，看式子在右边发生", "点一组关系，查看对应的向量变化")
        .replace("拖右边的 r", "拖动 r 滑块")
        .replace("右侧这条 slider", "这条滑块")
        .replace("右边的 next", "演示中的 next")
        .replace("右边那段 YAML", "演示中的 YAML")
        .replace("右边的 json", "生成的 json")
        .replace("右边的 prompt", "生成的 prompt")
        .replace("右侧详情", "对应详情")
        .replace("右边切换两种算法", "切换两种算法")
        .replace("右边拖 slider", "拖动滑块")
        .replace("右边这块卡", "这张演示卡")
        .replace(/右[边侧](?=实时拼出|会实时拼出|会生成|会展示|会给出|展示了)/g, "演示区");
      if (lead.contains(node)) next = next
        .replace("右边按 play", "点击「播放」")
        .replace("右边这张卡，就是 NLP", "试试分词演示，这就是 NLP")
        .replace("右边 6 个 chip", "演示中的 6 个选项")
        .replace("右边卡是", "演示卡是")
        .replace("右边就是同一个", "图中是同一个")
        .replace("右边的句子", "演示中的句子")
        .replace(/右边(?=这张|这块|那块|这条|这五段|那个输入框|那张图)/g, "")
        .replace(/右边(?=点|换|拖动|切换|选|保留|黑框|四个头|每一行|先用|把它|任一段)/g, "演示中");
      if (next !== node.data) node.data = next;
    }
    return true;
  }
  document.addEventListener("DOMContentLoaded", () => {
    if (prepareOpening()) return;
    const container = document.getElementById("root");
    if (!container) return;
    const mounted = new MutationObserver(() => {
      if (prepareOpening()) mounted.disconnect();
    });
    mounted.observe(container, { childList: true });
  }, { once: true });
})();
