"use client"

import Image from "next/image"
import Sites from "@/public/images/sites.gif"
import Design from "@/public/images/design.jpg"
import Ecommerce from "@/public/images/ecommerce.jpg"
import Landing from "@/public/images/landing.jpg"
import Setting from "@/public/images/setting.jpg"
import Link from "next/link"
import { useMemo, useEffect, useState } from "react" // Adicionado useState
import { ScrollReveal } from "@/components/ScrollReveal"
import { ArrowLeft, Settings, Droplets, Wrench, Zap, Eye, CheckCircle, Phone, Mail, ArrowRight } from "lucide-react"

export default function ServicosPage() {
  // Estado para controlar a montagem no cliente (evita erro de Hydration)
  const [isMounted, setIsMounted] = useState(false)

  const stars = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.6 + 0.2,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
    }))
  }, [])

  // Lógica de bloqueio e controle de montagem
  useEffect(() => {
    setIsMounted(true) // Define que o componente montou no navegador

    const blockContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      return false
    }

    const blockKeys = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase()

      // F12
      if (e.key === "F12") e.preventDefault()

      // Ctrl + Shift + I / J / C (DevTools)
      if (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(key)) {
        e.preventDefault()
      }

      // Ctrl + U (Ver código fonte)
      if (e.ctrlKey && key === "U") {
        e.preventDefault()
      }
    }

    // Adicionado '{ capture: true }' para garantir a prioridade do bloqueio
    document.addEventListener("contextmenu", blockContextMenu, { capture: true })
    document.addEventListener("keydown", blockKeys, { capture: true })

    return () => {
      document.removeEventListener("contextmenu", blockContextMenu, { capture: true })
      document.removeEventListener("keydown", blockKeys, { capture: true })
    }
  }, [])

  const services = [
    {
      icon: Settings,
      title: "Site Institucional",
      description: "Site profissional para sua empresa com várias páginas, formulário de contato e integrações.",
      image: Setting,
      features: [
        "Design personalizado e responsivo",
        "Estrutura completa das páginas principais",
        "Integração com WhatsApp e redes sociais",
        "Otimização básica para Google (SEO Básico)",
        "Publicação e suporte inicial",
      ],
      benefits: "Presença digital profissional que gera credibilidade e contatos",
    },
    {
      icon: Eye,
      title: "Landing Page",
      description: "Página única de alta conversão para campanhas, lançamentos e captação de leads.",
      image: Landing,
      features: [
        "Design focado em conversão",
        "Estrutura persuasiva",
        "Rápida e leve",
        "Integração com WhatsApp ou formulário",
        "Site responsivo",
        "Carregamento rápido",
        "Publicação da página",
      ],
      benefits: "Converte visitantes em leads com mensagem e design alinhados à campanha",
    },
    {
      icon: Droplets,
      title: "E-commerce",
      description: "Loja virtual completa com catálogo de produtos, carrinho, pagamento e gestão de pedidos.",
      image: Ecommerce,
      features: [
        "Design personalizado para loja virtual",
        "Cadastro de produtos",
        "Sistema de carrinho e checkout",
        "Integração com meios de pagamento",
        "Site responsivo",
        "Publicação da loja online",
      ],
      benefits: "Venda online 24 horas com experiência de compra profissional",
    },
    {
      icon: Zap,
      title: "Manutenção de Sites",
      description: "Atualizações de conteúdo, ajustes, segurança e melhorias no seu site já publicado.",
      image: Sites,
      features: [
        "Atualização de textos e imagens",
        "Correção de links e formulários",
        "Backup e segurança",
        "Pequenas alterações de layout",
        "Suporte por e-mail ou WhatsApp",
        "Planos mensais ou avulsos",
      ],
      benefits: "Site sempre atualizado e funcionando sem você precisar mexer em código",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-light to-white">
      <header className="relative bg-dark text-white py-8 shadow-xl overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Só renderiza as estrelas após o isMounted ser true (corrige erro de Hydration) */}
          {isMounted && stars.map((star) => (
            <div
              key={star.id}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link
                href="/"
                className="flex items-center text-primary-extralight hover:text-white transition-colors duration-300 group animate-bounce-left"
              >
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                Voltar ao Início
              </Link>
            </div>
            <Image
              src="/logo-devora.png"
              alt="Devora"
              width={120}
              height={60}
              className="w-[120px] h-[40px] drop-shadow-2xl hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>
      </header>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="space-y-16">
            {services.map((service, index) => (
              <ScrollReveal
                key={service.title}
                variant={index % 2 === 0 ? "left" : "right"}
                delay={index * 160}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-16 items-center animate-float-in`}
              >
                <div className="lg:w-1/2 w-full">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                    <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform group-hover:-rotate-1 transition-transform duration-500">
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={600}
                        height={400}
                        className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center">
                          <service.icon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2 w-full">
                  <div className="max-w-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                        <service.icon className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-primary-extralight font-light text-sm tracking-wider uppercase">
                        Serviço Especializado
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-extralight text-dark mb-4">{service.title}</h3>

                    <div className="bg-white/50 rounded-lg p-4 mb-6 border border-primary/5">
                      <p className="text-base text-dark/80 font-light leading-relaxed">{service.description}</p>
                    </div>

                    <div className="bg-gradient-to-br from-primary/5 via-white to-secondary/5 rounded-2xl p-6 sm:p-8 mb-6 border border-primary/10 shadow-lg">
                      <h4 className="text-xl font-light text-dark mb-6 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-primary-extralight mr-3" />
                        O que está incluído:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center bg-white/60 rounded-lg p-4 shadow-sm border border-primary/5 hover:shadow-md transition-shadow duration-300">
                            <CheckCircle className="w-5 h-5 text-primary-extralight mr-3 flex-shrink-0" />
                            <span className="text-dark/90 font-light text-sm leading-relaxed">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-primary/10 rounded-lg p-4 mb-6">
                      <p className="text-primary font-light">
                        <strong>Benefício:</strong> {service.benefits}
                      </p>
                    </div>

                    <Link
                      href="https://wa.link/wtip71"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white hover:shadow-glow transition-all duration-500 hover:scale-105 font-light tracking-wider group"
                    >
                      Solicitar Este Serviço
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Por Que Escolher */}
      <section className="bg-dark py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-6">
              Por Que Escolher a <span className="text-primary-extralight">Devora</span>?
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto font-light">
              Design exclusivo, tecnologia atual e compromisso com o resultado do seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center animate-float-in">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-extralight">+50</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Sites Entregues</h3>
              <p className="text-white/70 font-extralight">Projetos de diversos segmentos</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "200ms" }}>
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-extralight">100%</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Responsivos</h3>
              <p className="text-white/70 font-extralight">Sites que funcionam em celular e desktop</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "400ms" }}>
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-extralight">SEO</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Otimizados</h3>
              <p className="text-white/70 font-extralight">Preparados para aparecer no Google</p>
            </div>

            <div className="text-center animate-float-in" style={{ animationDelay: "600ms" }}>
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-extralight">Suporte</span>
              </div>
              <h3 className="text-xl font-light text-white mb-2">Pós-entrega</h3>
              <p className="text-white/70 font-extralight">Orientação e suporte após o site no ar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary"></div>
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/fundopreto.jpg"
            alt="Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-6 animate-float-in">
              Pronto para Ter Seu Site?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto font-light animate-float-in" style={{ animationDelay: "200ms" }}>
              Fale com a Devora e receba uma proposta sem compromisso. Vamos criar o site que sua marca merece.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-float-in" style={{ animationDelay: "400ms" }}>
              <Link
                href="https://wa.me/5544988313191"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 rounded-full bg-white text-primary hover:shadow-2xl transition-all duration-500 hover:scale-105 font-light tracking-wider group"
              >
                <Phone className="w-5 h-5 mr-2" />
                Falar no WhatsApp
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>

              <Link
                href="mailto:contato@devora.com.br"
                className="inline-flex items-center px-8 py-4 rounded-full border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-500 font-light tracking-wider group"
              >
                <Mail className="w-5 h-5 mr-2" />
                Enviar E-mail
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}