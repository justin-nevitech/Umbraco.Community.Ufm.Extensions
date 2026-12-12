import { UmbUfmRenderElement as f } from "@umbraco-cms/backoffice/ufm";
import { UMB_BLOCK_ENTRY_CONTEXT as u, UMB_BLOCK_WORKSPACE_CONTEXT as y } from "@umbraco-cms/backoffice/block";
import { UmbContextRequestEventImplementation as l } from "@umbraco-cms/backoffice/context-api";
const c = f.prototype, m = Object.getOwnPropertyDescriptor(c, "value"), a = /* @__PURE__ */ Symbol.for("umbraco-community-ufm-extensions.render-scope-patched");
if (m?.set && !m[a]) {
  const o = m.set;
  Object.defineProperty(c, "value", {
    ...m,
    set(t) {
      if (t && typeof t == "object" && !Array.isArray(t)) {
        const e = C(this);
        e && (t = {
          ...t,
          $contentTypeName: e.name,
          $contentTypeAlias: e.alias
        });
      }
      o.call(this, t);
    }
  }), m[a] = !0;
}
function C(o) {
  if (!o.isConnected) return;
  const t = p(o, u);
  if (t) {
    const n = t.getContentElementTypeName?.() ?? "", i = t.getContentElementTypeAlias?.() ?? "";
    if (n || i) return { name: n, alias: i };
  }
  const e = p(o, y);
  if (e) {
    const n = e.content?.structure?.getOwnerContentType?.();
    if (n) return { name: n.name ?? "", alias: n.alias ?? "" };
  }
}
function p(o, t) {
  const [e, n = "default"] = t.toString().split("#"), i = t.getDiscriminator?.();
  let r;
  return o.dispatchEvent(
    new l(
      e,
      n,
      (s) => i && !i(s) ? !1 : (r = s, !0),
      !0
    )
  ), r;
}
const E = [
  {
    type: "ufmComponent",
    alias: "Umbraco.Community.Ufm.Extensions.ContentTypeName",
    name: "Content Type Name Ufm Component",
    api: () => import("./content-type-name.component-DEl5KUcZ.js"),
    meta: {
      alias: "contentTypeName"
    }
  },
  {
    type: "ufmComponent",
    alias: "Umbraco.Community.Ufm.Extensions.ContentTypeAlias",
    name: "Content Type Alias Ufm Component",
    api: () => import("./content-type-alias.component-COCv1cIe.js"),
    meta: {
      alias: "contentTypeAlias"
    }
  },
  {
    type: "ufmComponent",
    alias: "Umbraco.Community.Ufm.Extensions.Debug",
    name: "Debug Dump Ufm Component",
    api: () => import("./debug-dump.component-B38tIL7n.js"),
    meta: {
      alias: "debug"
    }
  }
];
export {
  E as manifests
};
//# sourceMappingURL=umbraco-community-ufm-extensions.js.map
