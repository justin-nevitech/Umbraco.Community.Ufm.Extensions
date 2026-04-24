import type { Tokens } from '@umbraco-cms/backoffice/external/marked';
import { UmbUfmComponentBase } from '@umbraco-cms/backoffice/ufm';

import '../elements/content-type-name.element.js';

export class ContentTypeNameUfmComponentApi extends UmbUfmComponentBase {
  render(_token: Tokens.Generic) {
    return `<ufm-content-type-name></ufm-content-type-name>`;
  }
}

export { ContentTypeNameUfmComponentApi as api };
