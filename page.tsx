"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"

export default function Seca21Page() {
  const [isPreloaderVisible, setIsPreloaderVisible] = useState(true)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [shouldStartTypewriter, setShouldStartTypewriter] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const typewriterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    console.log("[v0] Component mounted, preloader visible:", isPreloaderVisible)
    console.log("[v0] Form submitted:", formSubmitted)
    console.log("[v0] Should start typewriter:", shouldStartTypewriter)
  }, [isPreloaderVisible, formSubmitted, shouldStartTypewriter])

  const storytellingText = `Maria tinha 42 anos e estava com 15 kg a mais desde que teve o segundo filho.

Todos os dias ela se olhava no espelho e suspirava... "Como eu deixei chegar nesse ponto?"

Ela já havia tentado academia (desistiu em 2 semanas), dieta da proteína (passou mal), dieta do carboidrato (não aguentou), jejum intermitente (ficou irritada)...

Nada funcionava por muito tempo.

Até que um dia, conversando com uma amiga nutricionista, ela descobriu algo que mudou tudo...

"Maria, você está tentando fazer mudanças muito radicais. Seu corpo está em modo de defesa!"

Foi aí que nasceu o método Seca 21.

Um protocolo simples, baseado em pequenas mudanças consistentes, que trabalha COM seu corpo, não contra ele.

Em 21 dias, Maria eliminou 7 kg de gordura localizada e recuperou a confiança.

Hoje ela usa as roupas que guardou no fundo do guarda-roupa há 5 anos.

E o melhor: sem sofrer, sem passar fome, sem viver na academia.`

  // Typewriter effect
  useEffect(() => {
    if (!typewriterRef.current || !shouldStartTypewriter) return

    console.log("[v0] Starting typewriter effect")
    let i = 0
    const typeWriter = () => {
      if (i < storytellingText.length) {
        typewriterRef.current!.innerHTML = storytellingText.slice(0, i + 1) + '<span class="cursor">|</span>'
        i++
        setTimeout(typeWriter, 50)
      }
    }

    const timer = setTimeout(typeWriter, 500)
    return () => clearTimeout(timer)
  }, [storytellingText, shouldStartTypewriter])

  // Create particles
  useEffect(() => {
    const createParticle = () => {
      const particle = document.createElement("div")
      particle.className = "particle"

      const size = Math.random() * 4 + 2
      particle.style.width = size + "px"
      particle.style.height = size + "px"
      particle.style.left = Math.random() * 100 + "%"
      particle.style.animationDuration = Math.random() * 15 + 10 + "s"
      particle.style.animationDelay = Math.random() * 5 + "s"

      document.body.appendChild(particle)

      setTimeout(() => {
        if (document.body.contains(particle)) {
          document.body.removeChild(particle)
        }
      }, 25000)
    }

    const interval = setInterval(createParticle, 2000)
    return () => clearInterval(interval)
  }, [])

  // Phone mask
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "")

    if (value.length >= 11) {
      value = value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
    } else if (value.length >= 7) {
      value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3")
    } else if (value.length >= 3) {
      value = value.replace(/(\d{2})(\d{0,5})/, "($1) $2")
    } else if (value.length >= 1) {
      value = value.replace(/(\d{0,2})/, "($1")
    }

    e.target.value = value
  }

  // Form validation
  const validateForm = (formData: FormData) => {
    const nome = formData.get("nome") as string
    const email = formData.get("email") as string
    const telefone = formData.get("telefone") as string

    if (nome.length < 2) {
      alert("Por favor, insira seu nome completo.")
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert("Por favor, insira um e-mail válido.")
      return false
    }

    if (telefone.length < 10) {
      alert("Por favor, insira um telefone válido.")
      return false
    }

    return true
  }

  // Handle form submission
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("[v0] Form submitted")

    if (formSubmitted) {
      alert("Formulário já foi enviado!")
      return
    }

    const formData = new FormData(e.currentTarget)

    if (!validateForm(formData)) {
      return
    }

    const nome = formData.get("nome") as string
    const email = formData.get("email") as string
    const telefone = formData.get("telefone") as string

    console.log("[v0] Form data validated successfully")
    setIsSubmitting(true)

    try {
      console.log("[v0] Enviando dados para API...")

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome, email, telefone }),
      })

      const result = await response.json()

      console.log("[v0] API Response status:", response.status)
      console.log("[v0] Response ok:", response.ok)

      if (result.error) {
        console.log("[v0] Erro retornado pela API:", result.error)
      }

      if (result.debug) {
        console.log("[v0] Debug info da API:", result.debug)
      }

      setFormSubmitted(true)
      setIsPreloaderVisible(false)
      console.log("[v0] Preloader hidden, starting typewriter timer")

      setTimeout(() => {
        setShouldStartTypewriter(true)
        console.log("[v0] Typewriter should start now")
      }, 800)

      setTimeout(() => {
        const homeElement = document.getElementById("home")
        if (homeElement) {
          homeElement.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)

      if (response.ok) {
        console.log("[v0] Lead processado com sucesso")
        if (result.success) {
          console.log("[v0] ✅ Dados salvos na planilha com sucesso!")
        } else {
          console.log("[v0] ⚠️ Dados capturados mas pode haver problema com a planilha")
        }
      } else {
        console.log("[v0] ❌ API retornou erro:", result.error)
        console.log("[v0] Verifique se a variável GOOGLE_APPS_SCRIPT_WEBHOOK_URL está configurada")
      }
    } catch (error) {
      console.error("[v0] ❌ Erro na requisição:", error)
      console.log("[v0] Verifique sua conexão e configuração do webhook")
      setFormSubmitted(true)
      setIsPreloaderVisible(false)

      setTimeout(() => {
        setShouldStartTypewriter(true)
      }, 800)

      setTimeout(() => {
        const homeElement = document.getElementById("home")
        if (homeElement) {
          homeElement.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Handle CTA button clicks
  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    const button = e.currentTarget
    const ripple = document.createElement("div")
    ripple.style.position = "absolute"
    ripple.style.borderRadius = "50%"
    ripple.style.background = "rgba(255,255,255,0.6)"
    ripple.style.transform = "scale(0)"
    ripple.style.animation = "ripple 0.6s linear"
    ripple.style.left = "50%"
    ripple.style.top = "50%"
    ripple.style.width = "20px"
    ripple.style.height = "20px"
    ripple.style.marginLeft = "-10px"
    ripple.style.marginTop = "-10px"

    button.style.position = "relative"
    button.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 600)

    setTimeout(() => {
      alert(
        "🚀 Redirecionando para o checkout...\n\nEm uma implementação real, aqui seria o link para sua página de pagamento!",
      )
    }, 300)
  }

  console.log("[v0] Rendering component, preloader visible:", isPreloaderVisible)

  return (
    <>
      {/* Preloader */}
      <div className={isPreloaderVisible ? "preloader" : "preloader-fechado"}>
        <div className="lead-capture-card">
          <h1 className="lead-capture-title">SECA 21</h1>
          <p className="lead-capture-subtitle">Elimine gordura localizada em 21 dias</p>

          <form className="lead-form" onSubmit={handleFormSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="nome"
                className="form-input"
                placeholder="Seu nome completo"
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Seu melhor e-mail"
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="tel"
                name="telefone"
                className="form-input"
                placeholder="Seu WhatsApp (11) 99999-9999"
                onChange={handlePhoneChange}
                disabled={isSubmitting}
                required
              />
            </div>

            <button type="submit" className="form-submit" disabled={isSubmitting}>
              {isSubmitting ? "⏳ Salvando..." : "🚀 Quero Transformar Meu Corpo"}
            </button>
          </form>
        </div>
      </div>

      {/* Animated lines */}
      <div className="lines">
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>

      {/* Floating elements */}
      <div className="floating-elements"></div>

      {/* Hero section */}
      <div className="hero" id="home">
        <div className="container">
          <h1>Descubra como eliminar a gordura localizada em 21 dias</h1>
          <p className="subheadline">Sem morrer na academia e sem enlouquecer com dietas radicais</p>
        </div>
      </div>

      <div className="container">
        {/* Storytelling section */}
        <div className="storytelling">
          <h3>A história que você precisa conhecer...</h3>
          <div ref={typewriterRef} style={{ minHeight: "400px", fontSize: "1.1em", lineHeight: "1.7" }} />
        </div>

        {/* Benefits section */}
        <div className="section">
          <h2>Você já tentou de tudo, mas nada funciona?</h2>
          <p>
            Esse protocolo foi criado para mulheres reais, com rotinas corridas, que precisam de algo{" "}
            <strong>simples, leve e que funcione de verdade</strong> – mesmo sem tempo, disciplina ou "boa genética".
          </p>

          <div className="benefits">
            <div className="benefit-item">
              <strong>✨ Redução visível da gordura localizada</strong>
              <br />
              Veja os resultados já na primeira semana, especialmente na região abdominal e braços
            </div>
            <div className="benefit-item">
              <strong>👗 Volte a vestir roupas menores</strong>
              <br />
              Sinta-se confiante novamente e pare de se esconder atrás de roupas largas
            </div>
            <div className="benefit-item">
              <strong>⚡ Mais disposição no dia a dia</strong>
              <br />
              Sem precisar viver de café ou remédios para ter energia
            </div>
            <div className="benefit-item">
              <strong>🎯 Rotina simples de seguir</strong>
              <br />
              Sem radicalismos, sem passar fome, sem abrir mão da vida social
            </div>
            <div className="benefit-item">
              <strong>🔄 100% adaptável à sua realidade</strong>
              <br />
              Funciona mesmo com rotina corrida, filhos pequenos e mil responsabilidades
            </div>
          </div>
        </div>

        {/* Target audience section */}
        <div className="section target-audience">
          <h2>Isso é pra você se...</h2>
          <ul className="target-list">
            <li>Você quer se sentir desejada pelo seu marido novamente</li>
            <li>Sonha em receber elogios das amigas sobre sua transformação</li>
            <li>Quer se sentir confortável usando biquíni na praia</li>
            <li>Deseja ficar confiante nas fotos e não se esconder mais</li>
            <li>Precisa de resultados rápidos para um evento especial</li>
            <li>Está cansada de começar e desistir de dietas</li>
            <li>Quer um método que funcione mesmo com a rotina corrida</li>
          </ul>
        </div>

        {/* CTA */}
        <div className="cta-center">
          <a href="#" className="cta-button" onClick={handleCtaClick}>
            🚀 Quero Começar Agora
          </a>
        </div>

        {/* Objections section */}
        <div className="section objections">
          <h2>Mas você deve estar pensando...</h2>

          <div className="objection-item">
            <h4>💭 "Não tenho tempo para mais uma coisa"</h4>
            <p>
              O Seca 21 foi pensado exatamente para isso! São apenas 10-15 minutos por dia. Menos tempo do que você
              gasta no Instagram. Tudo pode ser feito em casa, no seu ritmo.
            </p>
          </div>

          <div className="objection-item">
            <h4>💭 "Não tenho disciplina, sempre desisto"</h4>
            <p>
              Por isso criamos um checklist interativo que te guia dia a dia. Sem decisões complicadas, sem pensar
              muito. É só seguir o passo a passo simples que já está tudo pronto.
            </p>
          </div>

          <div className="objection-item">
            <h4>💭 "Já tentei de tudo e nada funciona"</h4>
            <p>
              Porque você estava tentando métodos extremos! O Seca 21 funciona com pequenas mudanças consistentes. Não é
              sobre perfeição, é sobre progressão.
            </p>
          </div>

          <div className="objection-item">
            <h4>💭 "Minha genética não ajuda"</h4>
            <p>
              Genética influencia, mas não determina! Temos alunas com "genética ruim" que conseguiram resultados
              incríveis. O segredo está na abordagem certa.
            </p>
          </div>
        </div>

        {/* Product content */}
        <div className="section product-content">
          <h2>O que você vai receber no Seca 21</h2>

          <div className="content-grid">
            <div className="content-card">
              <h4>📋 Checklist Interativo 21 Dias</h4>
              <p>Seu guia diário com tudo que precisa fazer. Marque as tarefas e acompanhe seu progresso.</p>
            </div>

            <div className="content-card">
              <h4>🍽️ Plano Alimentar Leve</h4>
              <p>Sem cortar tudo que você gosta. Aprenda a fazer escolhas inteligentes sem radicalismos.</p>
            </div>

            <div className="content-card">
              <h4>💪 Exercícios 10-15 min/dia</h4>
              <p>Movimentos simples focados na gordura localizada. Pode fazer em casa, sem equipamentos.</p>
            </div>

            <div className="content-card">
              <h4>🌿 Estratégia Detox Semanal</h4>
              <p>Um dia por semana para turbinar os resultados e acelerar a queima de gordura.</p>
            </div>

            <div className="content-card">
              <h4>🧠 Módulo Motivação</h4>
              <p>Dicas práticas para manter o foco e não desistir nos momentos difíceis.</p>
            </div>
          </div>
        </div>

        {/* Bonus section */}
        <div className="section bonus-section">
          <div className="bonus-content">
            <h2>🎁 BÔNUS ESPECIAL INCLUÍDO</h2>
            <h3>Pack de Prompts ChatGPT – Nutrição sob medida com IA</h3>
            <p>
              Você receberá um mini-guia com <strong>prompts prontos</strong> para usar no ChatGPT e criar cardápios
              personalizados com base nas suas preferências, rotina e objetivos.
            </p>
            <p>
              <strong>Formato:</strong> PDF com comandos prontos + instruções simples de uso.
            </p>
            <p>
              <em>Nunca mais fique na dúvida sobre o que comer!</em>
            </p>
          </div>
        </div>

        {/* Price section */}
        <div className="section price-section">
          <h2>Investimento que cabe no seu bolso</h2>
          <div
            style={{
              textDecoration: "line-through",
              opacity: 0.7,
              fontSize: "1.5em",
              marginBottom: "10px",
              animation: "strikethrough 1s ease-out",
            }}
          >
            De R$ 97
          </div>
          <div className="price">
            <span className="price-small">apenas</span>
            <br />
            R$ 37
            <div className="price-small">pagamento único</div>
          </div>
          <p>
            Menos que um dia de academia. Mais barato que um tratamento estético. O preço de uma transformação real.
          </p>
        </div>

        {/* CTA */}
        <div className="cta-center">
          <a href="#" className="cta-button" onClick={handleCtaClick}>
            💳 Quero Garantir Minha Vaga
          </a>
        </div>

        {/* Urgency section */}
        <div className="section urgency">
          <h2
            style={{
              fontSize: "2.2em",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
              animation: "urgencyTextPulse 1.5s ease-in-out infinite",
            }}
          >
            ⚠️ ATENÇÃO: OFERTA POR TEMPO LIMITADO ⚠️
          </h2>
          <p style={{ fontSize: "1.2em", fontWeight: 600 }}>
            O preço promocional de R$ 37 é válido apenas para as primeiras 100 pessoas. Depois disso, o valor voltará ao
            preço normal de R$ 97.
          </p>
          <p style={{ fontSize: "1.1em" }}>
            <strong>Não perca essa oportunidade de transformar seu corpo com mais de 60% de desconto!</strong>
          </p>
        </div>

        {/* Final CTA */}
        <div className="final-cta">
          <h2>Sua nova versão te espera!</h2>
          <p>
            Imagina daqui 21 dias você olhando no espelho e vendo uma versão mais confiante, mais leve, mais feliz de si
            mesma...
          </p>
          <p>
            <strong>Esse momento pode começar agora!</strong>
          </p>

          <a href="#" className="cta-button" onClick={handleCtaClick}>
            🔥 SIM, eu quero eliminar gordura em 21 dias
          </a>

          <p style={{ marginTop: "20px", fontSize: "0.9em", opacity: 0.8 }}>
            Download imediato após o pagamento • Acesso vitalício • Garantia de 7 dias
          </p>
        </div>
      </div>
    </>
  )
}
