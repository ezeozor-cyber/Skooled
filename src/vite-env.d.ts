/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_GOOGLE_MAPS_API_KEY: string;
  readonly VITE_PAYFAST_MERCHANT_ID: string;
  readonly VITE_GHL_DEFAULT_WIDGET_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
