"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { ScrollReveal } from "@/components/ScrollReveal"
import * as THREE from "three"
import {
  ArrowUpRight,
  ArrowRight,
  Wrench,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Droplets,
  Shield,
  TrendingUp,
  Settings,
  Eye,
  Zap,
} from "lucide-react"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [isMounted, setIsMounted] = useState(false)
  const starContainerRef = useRef<HTMLDivElement | null>(null)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Email inscrito:", email)
    alert("Obrigado por se inscrever! Você receberá nossas novidades em breve.")
    setEmail("")
  }

  // Lógica de bloqueio e controle de montagem
  useEffect(() => {
    setIsMounted(true)

    const blockContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      return false
    }

    const blockKeys = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase()

      if (e.key === "F12") e.preventDefault()

      if (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(key)) {
        e.preventDefault()
      }

      if (e.ctrlKey && key === "U") {
        e.preventDefault()
      }
    }

    document.addEventListener("contextmenu", blockContextMenu, { capture: true })
    document.addEventListener("keydown", blockKeys, { capture: true })

    return () => {
      document.removeEventListener("contextmenu", blockContextMenu, { capture: true })
      document.removeEventListener("keydown", blockKeys, { capture: true })
    }
  }, [])

  // Inicializa efeito de estrelas com three.js
  useEffect(() => {
    if (!starContainerRef.current) return

    // Cena
    const scene = new THREE.Scene()

    // Câmera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 5

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    starContainerRef.current.appendChild(renderer.domElement)

    // Quantidade de estrelas
    const starCount = 8000

    // Geometria
    const starGeometry = new THREE.BufferGeometry()
    const starPositions = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount * 3; i++) {
      starPositions[i] = (Math.random() - 0.5) * 1000
    }

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    )

    // Material
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.7,
    })

    // Sistema de estrelas
    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    // Animação
    function animate() {
      requestAnimationFrame(animate)

      const positions = stars.geometry.attributes.position.array as Float32Array

      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 2] += 2

        if (positions[i + 2] > 500) {
          positions[i + 2] = -500
        }
      }

      stars.geometry.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
    }

    animate()

    // Responsividade
    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)

      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      starContainerRef.current?.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  return (
    <>
      <div className="relative font-light overflow-x-hidden">
        <section className="relative min-h-[65vh] sm:min-h-[60vh] md:min-h-[55vh] flex flex-col">
          <div
            ref={starContainerRef}
            className="absolute inset-0 z-0 overflow-hidden bg-black"
          />

          <header className="relative z-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
            <nav className="flex items-center justify-between max-w-7xl mx-auto gap-4">
              <div className="flex items-center shrink-0 float-slow">
                <Image
                  src="/logo-devora.png"
                  alt="Devora Logo"
                  width={180}
                  height={60}
                  priority
                  className="h-9 sm:h-11 md:h-12 lg:h-14 w-auto drop-shadow-lg hover:scale-105 transition-transform duration-300"
                />
              </div>

              <button
                className="md:hidden text-white focus:outline-none shrink-0"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Abrir menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>

              <div className="hidden md:flex items-center gap-6 lg:gap-8 float-slow">
                <Link href="/sobre" className="text-white hover:text-primary-extralight transition-colors duration-300 text-sm lg:text-base">
                  Sobre Nós
                </Link>
                <Link
                  href="/servicos"
                  className="text-white hover:text-primary-extralight transition-colors duration-300 text-sm lg:text-base"
                >
                  Serviços
                </Link>
              </div>

              <Link
                href="https://wa.me/44988313191"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center px-4 lg:px-6 py-2.5 lg:py-3 rounded-full bg-white text-black hover:shadow-glow transition-all duration-500 hover:scale-105 text-sm lg:text-base whitespace-nowrap float-medium"
              >
                Fale Conosco
                <ArrowUpRight className="ml-2 h-4 w-4 lg:h-5 lg:w-5" />
              </Link>
            </nav>

            {mobileMenuOpen && (
              <div className="md:hidden fixed inset-0 bg-dark/95 backdrop-blur-sm z-[9999] animate-fade-in-bottom">
                <div className="flex justify-between items-center px-4 py-5 border-b border-primary/30">
                  <Image
                    src="/logo-devora.png"
                    alt="Devora Logo"
                    width={120}
                    height={40}
                    className="h-10 w-auto drop-shadow-lg"
                  />
                  <button className="text-white focus:outline-none" onClick={() => setMobileMenuOpen(false)}>
                    <X className="h-7 w-7" />
                  </button>
                </div>

                <div className="px-5 py-8 space-y-5">
                  <Link
                    href="/sobre"
                    className="block text-primary-extralight text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sobre Nós
                  </Link>
                  <Link
                    href="/servicos"
                    className="block text-white text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Serviços
                  </Link>
                  <Link
                    href="#contato"
                    className="block text-white text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contato
                  </Link>
                  <Link
                    href="https://wa.link/wtip71"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-6 text-center px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Fale Conosco
                  </Link>
                </div>
              </div>
            )}
          </header>

          <main className="relative z-10 px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
                <div className="lg:col-span-7">
                  <div className="mb-4 text-primary-extralight tracking-[0.2em] text-xs sm:text-sm md:text-base float-slow">
                    Devora - Criação de Sites e Soluções Digitais
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extralight text-white leading-[1.05] tracking-tight">
                    <span className="block overflow-hidden">
                      <span className="block animate-reveal-text float-slow">Sites que</span>
                    </span>
                    <span className="block overflow-hidden">
                      <span
                        className="block text-primary-extralight animate-reveal-text float-medium"
                        style={{ animationDelay: "400ms" }}
                      >
                        Convertem
                      </span>
                    </span>
                    <span className="block overflow-hidden">
                      <span className="block animate-reveal-text float-slow" style={{ animationDelay: "800ms" }}>
                        e Encantam
                      </span>
                    </span>
                  </h1>
                </div>

                <div className="lg:col-span-5 w-full max-w-2xl">
                  <p className="text-white/90 mb-6 text-sm sm:text-base md:text-lg leading-relaxed float-slow">
                    Criamos sites institucionais, landing pages e e-commerce com design moderno e foco em resultados.
                    Sua marca com presença digital profissional.
                  </p>

                  <p className="text-white/90 mb-8 text-sm sm:text-base md:text-lg leading-relaxed float-medium">
                    <strong className="text-primary-extralight">Design exclusivo</strong>,{" "}
                    <strong className="text-primary-extralight">tecnologia atual</strong> e{" "}
                    <strong className="text-primary-extralight">suporte contínuo</strong>. Sites rápidos, responsivos e
                    preparados para gerar leads e vendas.
                  </p>

                  <Link
                    href="https://wa.link/wtip71"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-5 sm:px-6 py-3 rounded-full bg-white text-black hover:shadow-glow transition-all duration-500 hover:scale-105 text-sm sm:text-base float-medium"
                  >
                    Peça seu Site
                    <ArrowUpRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </section>

        <section className="bg-dark py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal
              variant="up"
              className="mb-10 sm:mb-14 text-center"
            >
              <div className="text-primary-extralight tracking-[0.2em] mb-4 text-xs sm:text-sm md:text-base float-slow">
                Por Que Escolher a Devora
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight text-white leading-tight max-w-5xl mx-auto float-medium">
                Sites com <span className="text-primary-extralight">Design Único</span> e Tecnologia que Gera Resultados
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
              <ScrollReveal variant="left" delay={0} className="h-full">
                <div className="bg-dark border border-primary rounded-xl p-5 sm:p-6 lg:p-8 hover:shadow-glow-subtle transition-all duration-500 group float-slow h-full">
                  <div className="text-primary-extralight mb-5">
                    <div className="w-14 h-14 flex items-center justify-center">
                      <Shield className="w-10 h-10 group-hover:scale-110 transition-all duration-500" />
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extralight text-white mb-4 tracking-wide">Design Exclusivo</h3>
                  <p className="text-white/70 mb-8 text-sm sm:text-base leading-relaxed">
                    Cada site é pensado para a sua marca. Layouts modernos, responsivos e alinhados ao seu negócio.
                  </p>
                  <Link
                    href="/servicos"
                    className="text-primary-extralight flex items-center tracking-wider"
                  >
                    Saiba Mais
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={120} className="h-full">
                <div className="bg-primary border border-primary rounded-xl p-5 sm:p-6 lg:p-8 hover:shadow-glow-subtle transition-all duration-500 group float-medium h-full">
                  <div className="text-white mb-5">
                    <div className="w-14 h-14 flex items-center justify-center">
                      <TrendingUp className="w-10 h-10 group-hover:scale-110 transition-all duration-500" />
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extralight text-white mb-4 tracking-wide">Foco em Conversão</h3>
                  <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                    Estrutura e textos pensados para transformar visitantes em leads e clientes.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="right" delay={240} className="h-full md:col-span-2 xl:col-span-1">
                <div className="bg-white text-gray-800 rounded-xl p-5 sm:p-6 lg:p-8 shadow-md hover:shadow-xl transition-all duration-500 group float-slow h-full">
                  <div className="text-dark mb-5">
                    <div className="w-14 h-14 flex items-center justify-center">
                      <Droplets className="w-10 h-10 group-hover:scale-110 transition-all duration-500" />
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extralight text-dark mb-4 tracking-wide">
                    Suporte e Atualização
                  </h3>
                  <p className="text-dark/80 text-sm sm:text-base leading-relaxed">
                    Suporte pós-entrega e possibilidade de atualizações para manter seu site sempre atual.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-14">
              <div className="text-primary-extralight tracking-[0.2em] mb-4 text-xs sm:text-sm md:text-base float-slow">
                Como Funciona
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-dark leading-tight float-medium">
                Do Briefing ao <span className="text-primary-extralight">Site no Ar</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center mb-10 sm:mb-12">
              <ScrollReveal variant="left" className="float-slow">
                <Image
                  src="/images/processos.jpg"
                  alt="Processo de criação de sites da Devora"
                  width={600}
                  height={400}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full rounded-xl shadow-lg object-cover h-[240px] sm:h-[320px] md:h-[380px] lg:h-auto"
                />
              </ScrollReveal>

              <ScrollReveal variant="right" delay={120} className="float-medium">
                <h3 className="text-2xl sm:text-3xl font-extralight text-dark mb-6">Nosso Processo</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-light text-dark mb-2">Briefing e Estratégia</h4>
                      <p className="text-dark/70 text-sm sm:text-base">
                        Entendemos seu negócio, público e objetivos para definir a melhor solução.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-light text-dark mb-2">Design e Desenvolvimento</h4>
                      <p className="text-dark/70 text-sm sm:text-base">
                        Criamos o layout exclusivo e desenvolvemos com tecnologia moderna e responsiva.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-light text-dark mb-2">Entrega e Suporte</h4>
                      <p className="text-dark/70 text-sm sm:text-base">
                        Publicamos seu site, configuramos e oferecemos suporte para você aproveitar ao máximo.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
              <ScrollReveal variant="left" className="h-full">
                <div className="bg-neutral-100 rounded-xl p-5 sm:p-6 border-2 border-primary/20 float-slow h-full">
                  <h4 className="text-xl font-light text-primary mb-4 flex items-center">
                    <svg className="w-6 h-6 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Com a Devora
                  </h4>
                  <ul className="space-y-2 text-dark/80 text-sm sm:text-base">
                    <li>• Design exclusivo e moderno</li>
                    <li>• Site responsivo (celular e desktop)</li>
                    <li>• Rápido e otimizado para SEO</li>
                    <li>• Suporte e orientação</li>
                    <li>• Entrega no prazo</li>
                    <li>• Transparência no processo</li>
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="right" delay={120} className="h-full">
                <div className="bg-neutral-100 rounded-xl p-5 sm:p-6 border-2 border-neutral-300 float-medium h-full">
                  <h4 className="text-xl font-light text-neutral-700 mb-4 flex items-center">
                    <svg className="w-6 h-6 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Sem um site profissional
                  </h4>
                  <ul className="space-y-2 text-dark/80 text-sm sm:text-base">
                    <li>• Aparência genérica ou desatualizada</li>
                    <li>• Site que não funciona bem no celular</li>
                    <li>• Lentidão e baixa visibilidade no Google</li>
                    <li>• Abandono após a entrega</li>
                    <li>• Atrasos e falta de comunicação</li>
                    <li>• Custos escondidos</li>
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="bg-dark py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-10 mb-10 sm:mb-14 items-start">
              <ScrollReveal variant="left" className="lg:col-span-2">
                <div className="text-primary-extralight tracking-[0.2em] mb-4 text-xs sm:text-sm md:text-base float-slow">
                  Nossos Serviços
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight text-white leading-tight float-medium">
                  Especializados em <span className="text-primary-extralight">Criação de Sites</span> e Presença Digital
                </h2>
              </ScrollReveal>

              <ScrollReveal variant="right" delay={120}>
                <p className="text-white/70 leading-relaxed text-sm sm:text-base md:text-lg float-slow">
                  Desenvolvemos sites institucionais, landing pages e lojas virtuais com design exclusivo, tecnologia
                  atual e foco em resultados para seu negócio.
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 mb-8">
              <ScrollReveal variant="up" className="h-full">
                <div className="bg-dark border border-primary/30 rounded-xl p-5 sm:p-6 hover:shadow-glow-subtle hover:-translate-y-0.5 transition-all duration-500 float-slow h-full">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-light text-white mb-3">Site Institucional</h3>
                  <p className="text-white/70 text-sm">
                    Site profissional para sua empresa com páginas, formulários e integrações.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={120} className="h-full">
                <div className="bg-dark border border-primary/30 rounded-xl p-5 sm:p-6 hover:shadow-glow-subtle hover:-translate-y-0.5 transition-all duration-500 float-medium h-full">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                    <Droplets className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-light text-white mb-3">Landing Page</h3>
                  <p className="text-white/70 text-sm">
                    Página de conversão para campanhas, lançamentos e captação de leads.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={240} className="h-full">
                <div className="bg-dark border border-primary/30 rounded-xl p-5 sm:p-6 hover:shadow-glow-subtle hover:-translate-y-0.5 transition-all duration-500 float-slow h-full">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                    <Wrench className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-light text-white mb-3">E-commerce</h3>
                  <p className="text-white/70 text-sm">
                    Loja virtual completa com catálogo, carrinho, pagamento e gestão.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={360} className="h-full">
                <div className="bg-dark border border-primary/30 rounded-xl p-5 sm:p-6 hover:shadow-glow-subtle hover:-translate-y-0.5 transition-all duration-500 float-medium h-full">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-light text-white mb-3">Identidade Visual</h3>
                  <p className="text-white/70 text-sm">
                    Logo, cores e elementos visuais alinhados à sua marca.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={480} className="h-full">
                <div className="bg-dark border border-primary/30 rounded-xl p-5 sm:p-6 hover:shadow-glow-subtle hover:-translate-y-0.5 transition-all duration-500 float-slow h-full">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-light text-white mb-3">Manutenção de Sites</h3>
                  <p className="text-white/70 text-sm">
                    Atualizações de conteúdo, segurança e melhorias contínuas.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={600} className="sm:col-span-2 xl:col-span-1 h-full">
                <div className="bg-primary rounded-xl p-5 sm:p-6 flex flex-col justify-center float-medium h-full">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-light text-white mb-3">Consultoria Digital</h3>
                  <p className="text-white/90 text-sm">
                    Estratégia e orientação para sua presença online e crescimento.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="text-center float-slow">
              <Link
                href="/servicos"
                className="inline-flex items-center px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white hover:shadow-glow transition-all duration-500 hover:scale-105 text-sm sm:text-base"
              >
                Ver Todos os Serviços
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6 mb-10 sm:mb-14">
              <ScrollReveal variant="left">
                <div className="text-primary-extralight tracking-[0.2em] mb-4 text-xs sm:text-sm md:text-base float-slow">
                  Cases
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gray-800 leading-tight max-w-3xl float-medium">
                  Transformando Negócios com <span className="text-primary">Sites de Qualidade</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal variant="right" delay={120}>
                <Link
                  href="https://wa.link/wtip71"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:inline-flex items-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-dark transition-all duration-300 font-medium whitespace-nowrap float-medium"
                >
                  Fale Conosco
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </Link>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">
              <ScrollReveal variant="left" className="xl:col-span-2 float-slow">
                <div className="relative rounded-2xl overflow-hidden shadow-xl min-h-[340px] sm:min-h-[420px]">
                  <Image
                    src="/images/vendas.jpg"
                    alt="Projeto em destaque - E-commerce Devora"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 66vw"
                  />
                  <div className="absolute inset-0 bg-black/40" />

                  <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                    <span className="bg-primary/90 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium backdrop-blur-sm">
                      E-commerce - Loja Virtual
                    </span>
                  </div>

                  <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">+60% de Vendas Online</h3>
                    <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl">
                      A Devora criou a loja virtual completa: design exclusivo, catálogo e checkout. O cliente aumentou
                      vendas e presença digital.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="right" delay={180} className="md:col-span-2 xl:col-span-1">
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 float-slow">
                  <div className="relative">
                    <Image
                      src="/images/crescimento.jpg"
                      alt="E-commerce - Projeto Devora"
                      width={400}
                      height={250}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="w-full h-48 sm:h-52 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary/90 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-medium backdrop-blur-sm">
                        E-commerce
                      </span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3">Vendas online em crescimento</h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      Loja virtual com catálogo, carrinho e pagamento. Cliente expandiu vendas e passou a atender todo o
                      país.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:hidden text-center mt-8">
              <Link
                href="https://wa.link/wtip71"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-dark transition-all duration-300 font-medium"
              >
                Fale Conosco
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative py-14 sm:py-20 min-h-[320px] sm:min-h-[380px] flex items-center">
          <div
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/fundopreto.jpg')",
              filter: "brightness(0.4)",
            }}
          >
            <div className="absolute inset-0 bg-dark/60" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight text-white leading-tight mb-4 sm:mb-6 float-medium">
                Pronto para Ter Seu Site?
              </h2>

              <p className="text-white/90 leading-relaxed mb-6 sm:mb-10 text-sm sm:text-base md:text-lg float-slow">
                Fale com a Devora e receba uma proposta sem compromisso. Vamos criar o site que sua marca merece.
              </p>

              <div className="flex justify-center float-medium">
                <button
                  className="px-5 sm:px-8 py-3 sm:py-4 rounded-full bg-primary-extralight text-white font-light tracking-wider flex items-center gap-2 hover:shadow-glow transition-all duration-500 hover:scale-105 text-sm sm:text-base"
                  onClick={() => window.open("https://wa.link/wtip71", "_blank", "noopener,noreferrer")}
                >
                  Pedir Orçamento de Site
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-dark flex items-center justify-center ml-2">
                    <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-dark text-white" id="contato">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 sm:gap-10 items-start">
              <div className="float-slow sm:col-span-2 xl:col-span-1">
                <div className="mb-6">
                  <Image
                    src="/logo-devora.png"
                    alt="Devora Logo"
                    width={160}
                    height={55}
                    className="h-10 sm:h-12 md:h-14 w-auto drop-shadow-lg"
                  />
                </div>
                <p className="text-white/70 mb-6 text-sm sm:text-base leading-relaxed">
                  A Devora cria sites institucionais, landing pages e e-commerce. Design exclusivo, tecnologia atual e
                  suporte para sua presença digital.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href=""
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary-extralight flex items-center justify-center text-white hover:bg-secondary hover:text-dark transition-all duration-300"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.instagram.com/devora.sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary-extralight flex items-center justify-center text-white hover:bg-secondary hover:text-dark transition-all duration-300"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-primary-extralight flex items-center justify-center text-white hover:bg-secondary hover:text-dark transition-all duration-300"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="float-medium">
                <h4 className="text-lg sm:text-xl font-light mb-4 sm:mb-6">Links Rápidos</h4>
                <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                  <li><Link href="/" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">Início</Link></li>
                  <li><Link href="/sobre" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">Sobre Nós</Link></li>
                  <li><Link href="/servicos" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">Serviços</Link></li>
                  <li><Link href="#contato" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">Contato</Link></li>
                </ul>
              </div>

              <div className="float-slow">
                <h4 className="text-lg sm:text-xl font-light mb-4 sm:mb-6">Nossos Serviços</h4>
                <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                  <li><Link href="/servicos" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">Site Institucional</Link></li>
                  <li><Link href="/servicos" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">Landing Page</Link></li>
                  <li><Link href="/servicos" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">E-commerce</Link></li>
                  <li><Link href="/servicos" className="text-white/70 hover:text-primary-extralight transition-colors duration-300">Manutenção de Sites</Link></li>
                </ul>
              </div>

              <div className="float-medium">
                <h4 className="text-lg sm:text-xl font-light mb-4 sm:mb-6">Informações de Contato</h4>

                <div className="flex items-start mb-4 gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-extralight/50 flex items-center justify-center text-white shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white/70 mb-1 text-sm sm:text-base">Telefones</p>
                    <a href="tel:+5544988313191" className="text-primary-extralight hover:underline text-sm sm:text-base block break-words">(44) 98831-3191</a>
                    <a href="tel:+5544998651420" className="text-primary-extralight hover:underline text-sm sm:text-base block break-words">(44) 99865-1420</a>
                  </div>
                </div>

                <div className="flex items-start mb-6 gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-extralight/50 flex items-center justify-center text-white shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white/70 mb-1 text-sm sm:text-base">Email</p>
                    <a
                      href="mailto:contato@devora.com.br"
                      className="text-primary-extralight hover:underline text-sm sm:text-base break-all"
                    >
                      devorasites.contato@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-extralight/50 flex items-center justify-center text-white shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-white/70 mb-1 text-sm sm:text-base">Nossa Localização</p>
                    <p className="text-white text-sm sm:text-base leading-relaxed">
                      Avenida Minas Gerais, 1172
                      <br />
                      Cianorte - Paraná
                      <br />
                      CEP: 87200-404
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-primary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
              <div className="flex flex-col lg:flex-row justify-between items-center gap-4 text-center lg:text-left">
                <p className="text-white/60 text-sm sm:text-base">
                  © 2025 Devora. Todos os Direitos Reservados. Criação de sites e soluções digitais.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                  <Link href="#" className="text-white/60 hover:text-primary-extralight transition-colors duration-300 text-sm sm:text-base">
                    Política de Privacidade
                  </Link>
                  <Link href="#" className="text-white/60 hover:text-primary-extralight transition-colors duration-300 text-sm sm:text-base">
                    Termos e Condições
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}