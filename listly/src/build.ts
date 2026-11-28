import Constants from 'expo-constants'
import type { BuildContext } from '@/supabase/functions/_shared/marketplaces'

// What this build may do (app.config.js). Fixed when the app is built: there's no runtime or remote switch.
const extra = (Constants.expoConfig?.extra ?? {}) as { listlyBuild?: string; listlyDevExtension?: boolean }

/** A build is production unless it was built as development, or it's running from the dev server. */
export const BUILD: BuildContext = {
  production: !(extra.listlyBuild === 'development' || __DEV__),
  devExtension: extra.listlyDevExtension === true,
}
