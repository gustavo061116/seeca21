-- Script para criar a tabela de leads no Supabase
-- Execute este script no SQL Editor do Supabase

CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  fonte TEXT DEFAULT 'Seca 21 Landing Page'
);

-- Criar índice para melhor performance
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);

-- Habilitar Row Level Security (RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserção de dados (necessário para o formulário funcionar)
CREATE POLICY "Allow public insert" ON leads
  FOR INSERT 
  WITH CHECK (true);

-- Política para permitir leitura apenas para usuários autenticados (opcional)
CREATE POLICY "Allow authenticated read" ON leads
  FOR SELECT 
  USING (auth.role() = 'authenticated');
