/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_MAPBOX_TOKEN: string
  readonly VITE_HUBSPOT_PORTAL_ID: string
  readonly VITE_GTM_ID: string
  readonly VITE_HOTJAR_ID: string
  readonly VITE_HOCKEYSTACK_API_KEY: string
  readonly VITE_SNOWPLOW_COLLECTOR: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
