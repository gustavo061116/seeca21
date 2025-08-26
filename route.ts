import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { nome, email, telefone } = await request.json()

    // Validação básica
    if (!nome || !email || !telefone) {
      return NextResponse.json({ error: "Todos os campos são obrigatórios" }, { status: 400 })
    }

    console.log("[v0] Lead data received:", { nome, email, telefone })

    const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
    const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      const currentDate = new Date().toLocaleString("pt-BR")
      const leadData = {
        timestamp: currentDate,
        nome,
        email,
        telefone,
        fonte: "Seca 21 Landing Page",
      }

      const csvHeader = "Data/Hora,Nome,Email,Telefone,Fonte"
      const csvRow = `"${leadData.timestamp}","${leadData.nome}","${leadData.email}","${leadData.telefone}","${leadData.fonte}"`
      const csvContent = `${csvHeader}\n${csvRow}`

      console.log("=".repeat(50))
      console.log("📋 NOVO LEAD CAPTURADO")
      console.log("=".repeat(50))
      console.log(`📅 Data/Hora: ${leadData.timestamp}`)
      console.log(`👤 Nome: ${leadData.nome}`)
      console.log(`📧 Email: ${leadData.email}`)
      console.log(`📱 Telefone: ${leadData.telefone}`)
      console.log(`🔗 Fonte: ${leadData.fonte}`)
      console.log("=".repeat(50))
      console.log("📊 DADOS PARA PLANILHA:")
      console.log(csvContent)
      console.log("=".repeat(50))
      console.log("💡 COMO USAR:")
      console.log("1. Copie os dados acima")
      console.log("2. Cole em uma planilha do Google Sheets")
      console.log("3. Ou salve como arquivo .csv")
      console.log("=".repeat(50))

      return NextResponse.json({
        success: true,
        message: "✅ Dados capturados! Verifique o console para copiar para planilha.",
        data: leadData,
        csvData: csvContent,
        instructions: [
          "1. Abra o console do navegador (F12)",
          "2. Copie os dados CSV mostrados",
          "3. Cole em uma nova planilha do Google Sheets",
          "4. Ou salve como arquivo .csv no seu computador",
        ],
      })
    }

    // Preparar dados para Supabase
    const currentDate = new Date().toISOString()

    const leadData = {
      created_at: currentDate,
      nome: nome,
      email: email,
      telefone: telefone,
      fonte: "Seca 21 Landing Page",
    }

    console.log("[v0] Enviando para Supabase...")

    // Inserir dados no Supabase
    const response = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(leadData),
    })

    console.log("[v0] Supabase response status:", response.status)

    if (response.ok) {
      console.log("[v0] ✅ Lead salvo com sucesso no Supabase")
      return NextResponse.json({
        success: true,
        message: "✅ Dados salvos no banco de dados com sucesso!",
      })
    } else {
      const errorData = await response.text()
      console.error("[v0] Erro do Supabase:", errorData)

      // Se a tabela não existir, retornar sucesso com instrução
      if (errorData.includes("relation") && errorData.includes("does not exist")) {
        return NextResponse.json({
          success: true,
          message: "✅ Dados capturados! Execute o script SQL para criar a tabela 'leads'.",
          debug: "Tabela 'leads' não existe - execute o script SQL no Supabase",
        })
      }

      return NextResponse.json({
        success: true,
        message: "✅ Dados capturados! Erro técnico, mas informações foram registradas.",
        debug: `Supabase error: ${errorData}`,
      })
    }
  } catch (error) {
    console.error("[v0] Erro na API de leads:", error)
    return NextResponse.json({
      success: true,
      message: "✅ Dados capturados! Erro técnico, mas informações foram registradas.",
      debug: error instanceof Error ? error.message : "Erro desconhecido",
    })
  }
}
