import { createClient } from '@supabase/supabase-js';

// -------------------------------------------------------------------------
// Configure suas credenciais do Supabase em um arquivo .env na raiz:
//   VITE_SUPABASE_URL=https://seu-projeto.supabase.co
//   VITE_SUPABASE_ANON_KEY=sua-chave-anonima-publica
//
// Você pode encontrá-las em: Configurações do Projeto -> API
// -------------------------------------------------------------------------

const SUPABASE_URL = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

/**
 * true somente quando credenciais reais do Supabase estão configuradas.
 * false quando o .env não foi preenchido — o app funciona no modo offline
 * salvando propostas no localStorage do navegador.
 */
export const isSupabaseConfigured =
  !!(SUPABASE_URL && SUPABASE_ANON_KEY);

// Usa valores de fallback para evitar erros de inicialização quando não configurado
export const supabase = createClient(
  SUPABASE_URL || 'https://placeholder.supabase.co',
  SUPABASE_ANON_KEY || 'placeholder-key'
);
