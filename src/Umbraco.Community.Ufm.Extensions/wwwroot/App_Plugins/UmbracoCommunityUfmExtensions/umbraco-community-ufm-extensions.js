import { UmbUfmRenderElement as f } from "@umbraco-cms/backoffice/ufm";
import { UMB_BLOCK_ENTRY_CONTEXT as y, UMB_BLOCK_WORKSPACE_CONTEXT as l } from "@umbraco-cms/backoffice/block";
import { UmbContextRequestEventImplementation as C } from "@umbraco-cms/backoffice/context-api";
const c = f.prototype, r = Object.getOwnPropertyDescriptor(c, "value"), a = /* @__PURE__ */ Symbol.for("umbraco-community-ufm-extensions.render-scope-patched");
if (r?.set && !r[a]) {
  const o = r.set;
  Object.defineProperty(c, "value", {
    ...r,
    set(t) {
      if (t && typeof t == "object" && !Array.isArray(t)) {
        const e = u(this);
        e && (t = {
          ...t,
          $contentTypeName: e.name,
          $contentTypeAlias: e.alias
        });
      }
      o.call(this, t);
    }
  }), r[a] = !0;
}
function u(o) {
  if (!o.isConnected) return;
  const t = p(o, y);
  if (t) {
    const n = t.getContentElementTypeName?.() ?? "", i = t.getContentElementTypeAlias?.() ?? "";
    if (n || i) return { name: n, alias: i };
  }
  const e = p(o, l);
  if (e) {
    const n = e.content?.structure?.getOwnerContentType?.();
    if (n) return { name: n.name ?? "", alias: n.alias ?? "" };
  }
}
function p(o, t) {
  const [e, n = "default"] = t.toString().split("#"), i = t.getDiscriminator?.();
  let s;
  return o.dispatchEvent(
    new C(
      e,
      n,
      (m) => i && !i(m) ? !1 : (s = m, !0),
      !0
    )
  ), s;
}
const A = [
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
  }
];
export {
  A as manifests
};
//# sourceMappingURL=umbraco-community-ufm-extensions.js.map
