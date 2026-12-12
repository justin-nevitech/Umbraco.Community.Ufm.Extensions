import { UmbUfmComponentBase as f } from "@umbraco-cms/backoffice/ufm";
import { css as b, customElement as w, html as C } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement as D } from "@umbraco-cms/backoffice/lit-element";
import { UMB_BLOCK_ENTRY_CONTEXT as y } from "@umbraco-cms/backoffice/block";
var E = Object.getOwnPropertyDescriptor, _ = (e) => {
  throw TypeError(e);
}, k = (e, t, s, a) => {
  for (var i = a > 1 ? void 0 : a ? E(t, s) : t, p = e.length - 1, d; p >= 0; p--)
    (d = e[p]) && (i = d(i) || i);
  return i;
}, g = (e, t, s) => t.has(e) || _("Cannot " + s), m = (e, t, s) => (g(e, t, "read from private field"), s ? s.call(e) : t.get(e)), c = (e, t, s) => t.has(e) ? _("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, s), h = (e, t, s, a) => (g(e, t, "write to private field"), t.set(e, s), s), o = (e, t, s) => (g(e, t, "access private method"), s), u, l, r, n;
const U = "ufm-debug-dump";
let v = class extends D {
  constructor() {
    super(), c(this, r), c(this, u), c(this, l), this.consumeContext(y, async (e) => {
      if (!e) return;
      this.observe(e.contentElementTypeAlias, (a) => h(this, u, a), "observeDebugAlias"), this.observe(e.contentKey, (a) => h(this, l, a), "observeDebugContentKey"), console.log(o(this, r, n).call(this, "raw content"), e.getContent()?.values), console.log(o(this, r, n).call(this, "raw settings"), e.getSettings()?.values);
      const t = await e.contentValues();
      this.observe(
        t,
        (a) => console.log(o(this, r, n).call(this, "content"), a, "raw:", e.getContent()?.values),
        "observeDebugContentValues"
      );
      const s = await e.settingsValues();
      this.observe(
        s,
        (a) => console.log(o(this, r, n).call(this, "settings"), a, "raw:", e.getSettings()?.values),
        "observeDebugSettingsValues"
      );
    });
  }
  render() {
    return C`<span class="badge">[debug: see console]</span>`;
  }
};
u = /* @__PURE__ */ new WeakMap();
l = /* @__PURE__ */ new WeakMap();
r = /* @__PURE__ */ new WeakSet();
n = function(e) {
  return `[ufm debug] ${m(this, u) ?? "?"} (${m(this, l) ?? "?"}) ${e}:`;
};
v.styles = b`
    .badge {
      color: var(--uui-color-warning-contrast, #000);
      background: var(--uui-color-warning, #fbd142);
      border-radius: var(--uui-border-radius, 6px);
      display: inline-block;
      padding: var(--uui-size-space-1, 3px) var(--uui-size-space-2, 6px);
      font-size: inherit;
    }
  `;
v = k([
  w(U)
], v);
class K extends f {
  render(t) {
    return "<ufm-debug-dump></ufm-debug-dump>";
  }
}
export {
  K as DebugDumpUfmComponentApi,
  K as api
};
//# sourceMappingURL=debug-dump.component-B38tIL7n.js.map
