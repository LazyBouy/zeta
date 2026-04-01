import type { Command } from '../../commands.js'
import { hasOsmosisApiKeyAuth } from '../../utils/auth.js'
import { isEnvTruthy } from '../../utils/envUtils.js'

export default () =>
  ({
    type: 'local-jsx',
    name: 'login',
    description: hasOsmosisApiKeyAuth()
      ? 'Switch Osmosis accounts'
      : 'Sign in with your Osmosis account',
    isEnabled: () => !isEnvTruthy(process.env.DISABLE_LOGIN_COMMAND),
    load: () => import('./login.js'),
  }) satisfies Command
