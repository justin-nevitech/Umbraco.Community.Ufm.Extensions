import { UmbUfmComponentBase as i } from "@umbraco-cms/backoffice/ufm";
import { state as f, customElement as _, html as c } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement as u } from "@umbraco-cms/backoffice/lit-element";
import { UMB_BLOCK_ENTRY_CONTEXT as C, UMB_BLOCK_WORKSPACE_CONTEXT as y } from "@umbraco-cms/backoffice/block";
import { g as l } from "./content-type-lookup-BXqy8AHF.js";
var T = Object.defineProperty, h = Object.getOwnPropertyDescriptor, a = (t, e, o, r) => {
  for (var n = r > 1 ? void 0 : r ? h(e, o) : e, m = t.length - 1, s; m >= 0; m--)
    (s = t[m]) && (n = (r ? s(e, o, n) : s(n)) || n);
  return r && n && T(e, o, n), n;
};
const v = "ufm-content-type-name";
let p = class extends u {
  constructor() {
    super(), this._name = "", this.consumeContext(C, (t) => {
      t && this.observe(
        t.contentElementTypeKey,
        async (e) => {
          const o = await l(this, e);
          this._name = o.name;
        },
        "observeContentElementTypeKey"
      );
    }), this.consumeContext(y, (t) => {
      t && this.observe(
        t.content.structure.ownerContentTypeName,
        (e) => {
          e && (this._name = e);
        },
        "observeOwnerContentTypeName"
      );
    });
  }
  render() {
    return c`${this._name}`;
  }
};
a([
  f()
], p.prototype, "_name", 2);
p = a([
  _(v)
], p);
class w extends i {
  render(e) {
    return "<ufm-content-type-name></ufm-content-type-name>";
  }
}
export {
  w as ContentTypeNameUfmComponentApi,
  w as api
};
//# sourceMappingURL=content-type-name.component-DEl5KUcZ.js.map
