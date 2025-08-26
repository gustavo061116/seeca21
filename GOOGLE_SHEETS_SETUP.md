# Configuração do Google Sheets com Apps Script

## Passo 1: Criar a Planilha
1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha chamada "Leads Seca 21"
3. Na primeira linha, adicione os cabeçalhos:
   - A1: Data/Hora
   - B1: Nome
   - C1: Email
   - D1: Telefone
   - E1: Fonte

## Passo 2: Criar o Google Apps Script
1. Na planilha, vá em **Extensões > Apps Script**
2. Substitua o código padrão pelo seguinte:

\`\`\`javascript
function doPost(e) {
  try {
    // Obter a planilha ativa
    const sheet = SpreadsheetApp.getActiveSheet();
    
    // Parse dos dados recebidos
    const data = JSON.parse(e.postData.contents);
    
    // Adicionar nova linha com os dados
    sheet.appendRow([
      data.timestamp,
      data.nome,
      data.email,
      data.telefone,
      data.fonte
    ]);
    
    // Retornar sucesso
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Retornar erro
    return ContentService
      .createTextOutput(JSON.stringify({error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
\`\`\`

## Passo 3: Publicar o Script (IMPORTANTE!)
1. **Salve o projeto** (Ctrl+S)
2. Clique em **Implantar > Nova implantação**
3. Clique no ícone de **engrenagem** ao lado de "Tipo"
4. Escolha **Aplicativo da Web**
5. **CONFIGURAÇÕES CRÍTICAS:**
   - **Executar como**: "Eu" (sua conta)
   - **Quem tem acesso**: "Qualquer pessoa" (necessário para receber dados)
6. Clique em **Implantar**
7. **Autorize as permissões** quando solicitado
8. Copie a **URL do aplicativo da Web** (algo como: `https://script.google.com/macros/s/ABC123.../exec`)

## Passo 4: Configurar no Vercel
1. No seu projeto Vercel, vá em **Settings > Environment Variables**
2. Adicione uma nova variável:
   - Name: `GOOGLE_APPS_SCRIPT_WEBHOOK_URL`
   - Value: [Cole a URL copiada do Apps Script]
3. **Redeploy** o projeto para aplicar as mudanças

## Solução de Problemas

### Se receber erro "Moved Temporarily":
1. Verifique se o script foi publicado como **Aplicativo da Web**
2. Confirme que "Quem tem acesso" está como **Qualquer pessoa**
3. Certifique-se de ter autorizado todas as permissões
4. Tente criar uma **nova implantação** (não editar a existente)

### Se os dados não aparecerem na planilha:
1. Verifique se a URL no Vercel está correta
2. Teste o webhook diretamente com uma ferramenta como Postman
3. Verifique os logs do Apps Script em **Execuções**

## Teste
Após configurar corretamente, teste o formulário na landing page. Os dados devem aparecer automaticamente na planilha com timestamp brasileiro!

## Dica de Segurança
A configuração "Qualquer pessoa" é apenas para o webhook receber dados. Sua planilha permanece privada e só você tem acesso a ela.
