import { UmbDocumentTypeDetailRepository as f } from "@umbraco-cms/backoffice/document-type";
const s = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), l = { name: "", alias: "" };
async function u(c, n) {
  if (!n) return l;
  const a = s.get(n);
  if (a !== void 0) return a;
  let t = e.get(n);
  return t || (t = (async () => {
    try {
      const r = new f(c), { data: o } = await r.requestByUnique(n), i = {
        name: o?.name ?? "",
        alias: o?.alias ?? ""
      };
      return s.set(n, i), i;
    } finally {
      e.delete(n);
    }
  })(), e.set(n, t)), t;
}
export {
  u as g
};
//# sourceMappingURL=content-type-lookup-BXqy8AHF.js.map
