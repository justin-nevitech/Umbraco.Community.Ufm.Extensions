import { UmbUfmComponentBase as p } from "@umbraco-cms/backoffice/ufm";
import { state as l, customElement as f, html as _ } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement as c } from "@umbraco-cms/backoffice/lit-element";
import { UMB_BLOCK_ENTRY_CONTEXT as u, UMB_BLOCK_WORKSPACE_CONTEXT as C } from "@umbraco-cms/backoffice/block";
import { g as y } from "./content-type-lookup-BXqy8AHF.js";
var T = Object.defineProperty, h = Object.getOwnPropertyDescriptor, m = (t, e, s, o) => {
  for (var n = o > 1 ? void 0 : o ? h(e, s) : e, r = t.length - 1, i; r >= 0; r--)
    (i = t[r]) && (n = (o ? i(e, s, n) : i(n)) || n);
  return o && n && T(e, s, n), n;
};
const v = "ufm-content-type-alias";
let a = class extends c {
  constructor() {
    super(), this._alias = "", this.consumeContext(u, (t) => {
      t && this.observe(
        t.contentElementTypeKey,
        async (e) => {
          const s = await y(this, e);
          this._alias = s.alias;
        },
        "observeContentElementTypeKey"
      );
    }), this.consumeContext(C, (t) => {
      t && this.observe(
        t.content.structure.ownerContentTypeAlias,
        (e) => {
          e && (this._alias = e);
        },
        "observeOwnerContentTypeAlias"
      );
    });
  }
  render() {
    return _`${this._alias}`;
  }
};
m([
  l()
], a.prototype, "_alias", 2);
a = m([
  f(v)
], a);
class w extends p {
  render(e) {
    return "<ufm-content-type-alias></ufm-content-type-alias>";
  }
}
export {
  w as ContentTypeAliasUfmComponentApi,
  w as api
};
//# sourceMappingURL=content-type-alias.component-COCv1cIe.js.map
