# Configuração do Supabase para Seca 21

## 1. Criar Projeto no Supabase
1. Acesse https://supabase.com
2. Clique em "Start your project"
3. Crie uma nova organização (se necessário)
4. Clique em "New project"
5. Escolha um nome: "seca-21-leads"
6. Defina uma senha forte para o banco
7. Escolha a região mais próxima (South America)
8. Clique em "Create new project"

## 2. Executar Script SQL
1. No painel do Supabase, vá em **SQL Editor**
2. Clique em **"New query"**
3. Cole o conteúdo do arquivo `scripts/create-leads-table.sql`
4. Clique em **"Run"** para executar

## 3. Obter Credenciais
1. Vá em **Settings** → **API**
2. Copie a **Project URL** 
3. Copie a **anon public** key

## 4. Configurar Variáveis de Ambiente
Adicione no seu projeto Vercel:
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=sua_project_url_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_anon_key_aqui
\`\`\`

## 5. Visualizar Dados
1. No Supabase, vá em **Table Editor**
2. Selecione a tabela **"leads"**
3. Veja todos os dados capturados em tempo real

## Vantagens do Supabase
- ✅ Interface web simples
- ✅ Funciona em qualquer dispositivo
- ✅ Dados organizados em tabela
- ✅ Backup automático
- ✅ Gratuito até 50.000 linhas
- ✅ API REST automática
