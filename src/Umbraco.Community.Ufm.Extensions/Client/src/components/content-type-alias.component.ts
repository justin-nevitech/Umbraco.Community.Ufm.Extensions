import type { Tokens } from '@umbraco-cms/backoffice/external/marked';
import { UmbUfmComponentBase } from '@umbraco-cms/backoffice/ufm';

import '../elements/content-type-alias.element.js';

export class ContentTypeAliasUfmComponentApi extends UmbUfmComponentBase {
  render(_token: Tokens.Generic) {
    return `<ufm-content-type-alias></ufm-content-type-alias>`;
  }
}

export { ContentTypeAliasUfmComponentApi as api };
