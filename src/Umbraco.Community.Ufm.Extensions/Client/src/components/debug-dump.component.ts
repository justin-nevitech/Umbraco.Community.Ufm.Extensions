import type { Tokens } from '@umbraco-cms/backoffice/external/marked';
import { UmbUfmComponentBase } from '@umbraco-cms/backoffice/ufm';

import '../elements/debug-dump.element.js';

export class DebugDumpUfmComponentApi extends UmbUfmComponentBase {
  render(_token: Tokens.Generic) {
    return `<ufm-debug-dump></ufm-debug-dump>`;
  }
}

export { DebugDumpUfmComponentApi as api };
