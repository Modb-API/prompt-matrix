const $ = (id) => document.getElementById(id);
const get = (id) => $(id).value.trim();
function ensure(ok, msg) {
  if (!ok) throw Error(msg);
}
function parse(text, label) {
  try {
    return JSON.parse(text);
  } catch (e) {
    throw Error(label + "：" + e.message);
  }
}
const fmt = (obj) => JSON.stringify(obj, null, 2);
let extension = "txt";
function show(message, output, ext = "txt", bad = false) {
  extension = ext;
  $("status").textContent = message;
  $("status").className = bad ? "bad" : "";
  $("result").textContent = output;
  $("copy").disabled = $("save").disabled = !output;
  $("copy").textContent = "复制";
}
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("copy").textContent = "已复制";
  } catch {
    $("copy").textContent = "请选中文本复制";
  }
};
$("save").onclick = () => {
  const a = document.createElement("a");
  a.download = document.body.dataset.tool + "." + extension;
  a.href = URL.createObjectURL(
    new Blob([$("result").textContent], { type: "text/plain;charset=utf-8" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
};
$("settings").onsubmit = (e) => e.preventDefault();

function build() {
  const pattern = get("pattern"),
    vars = parse(get("vars"), "变量 JSON");
  ensure(vars && typeof vars === "object" && !Array.isArray(vars), "请使用 JSON 对象");
  const token = /\{\{([^{}]+)\}\}/g;
  const keys = [...new Set([...pattern.matchAll(token)].map((m) => m[1].trim()))];
  ensure(keys.length && keys.every(Boolean), "请填写至少一个有效占位符");
  let count = 1,
    size = pattern.length;
  for (const key of keys) {
    const list = vars[key];
    ensure(Object.hasOwn(vars, key) && Array.isArray(list) && list.length, `缺少非空数组：${key}`);
    ensure(
      list.every((x) => ["number", "string", "boolean"].includes(typeof x)),
      `${key} 只支持数字、文本或布尔值`,
    );
    count *= list.length;
    ensure(count <= 1000, "最多生成 1000 条，请缩小变量范围");
    size +=
      Math.max(...list.map((x) => String(x).length)) *
      [...pattern.matchAll(token)].filter((m) => m[1].trim() === key).length;
  }
  ensure(count * size < 3000000, "结果过长，请分批生成");
  const unused = Object.keys(vars).filter((k) => !keys.includes(k));
  const rows = [];
  for (let i = 0; i < count; i++) {
    let j = i;
    const values = Object.create(null);
    for (let k = keys.length - 1; k >= 0; k--) {
      const key = keys[k];
      values[key] = vars[key][j % vars[key].length];
      j = Math.floor(j / vars[key].length);
    }
    rows.push({
      id: i + 1,
      variables: values,
      prompt: pattern.replace(token, (_, key) => String(values[key.trim()])),
    });
  }
  const lines = get("format") === "JSONL";
  show(
    `${keys.length} 个变量 · ${count} 条提示词` +
      (unused.length ? " · 未使用：" + unused.join("、") : ""),
    lines ? rows.map((x) => JSON.stringify(x)).join("\n") : rows.map((x) => x.prompt).join("\n\n"),
    lines ? "jsonl" : "txt",
  );
}

function refresh() {
  try {
    build();
  } catch (error) {
    show("请检查输入", error.message, "txt", true);
    $("save").disabled = $("copy").disabled = true;
  }
}
$("settings").addEventListener("input", refresh);
$("reset").onclick = () => {
  $("settings").reset();
  refresh();
};
refresh();
