/* Configuração do login e da sincronização na nuvem (Supabase).
   Deixe vazio para usar só no navegador (sem conta).
   Os dois valores ficam em Supabase → Project Settings → API (ou "Connect").
   A chave "anon"/"publishable" é pública por natureza: a proteção dos dados é feita
   pelas políticas de segurança (RLS) criadas em supabase/schema.sql.
   NUNCA coloque aqui a chave "service_role"/"secret". */
window.PA_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: ""
};
