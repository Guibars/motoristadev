import { createClient } from '@supabase/supabase-js';

// -------------------------------------------------------------------------
// ATENÇÃO: SUBSTITUA ESTES VALORES PELAS SUAS CREDENCIAIS DO SUPABASE
// Você pode encontrá-las em: Configurações do Projeto -> API
// -------------------------------------------------------------------------

const SUPABASE_URL = 'https://sua-url-do-projeto.supabase.co';
const SUPABASE_ANON_KEY = 'sua-chave-anonima-publica';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);