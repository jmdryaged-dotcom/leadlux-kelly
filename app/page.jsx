import React, { useState, useEffect } from 'react';
import { Menu, X, Check, ArrowRight, Zap, Target, TrendingUp, Clock, Shield, MessageCircle } from 'lucide-react';

const LeadLuxLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('pro');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const plans = [
    {
      name: 'Starter',
      price: 197,
      description: 'Perfeito para começar',
      features: [
        'IA detectando leads automaticamente',
        'Até 50 leads/mês',
        'Conteúdo básico Instagram (1x semana)',
        'Follow-up WhatsApp simples',
        'Dashboard essencial',
      ],
      cta: 'Comece agora',
      badge: null,
    },
    {
      name: 'Pro',
      price: 497,
      description: 'Mais vendas. Mais rápido.',
      features: [
        'IA detectando leads em tempo real',
        'Leads ilimitados',
        'Conteúdo premium Instagram (3x semana)',
        'Automação inteligente WhatsApp',
        'Dashboard avançado + alertas',
        'Análise de concorrência',
        'Suporte prioritário',
      ],
      cta: 'Ativar teste grátis',
      badge: 'MAIS POPULAR',
      highlighted: true,
    },
    {
      name: 'Elite',
      price: 997,
      description: 'Para quem quer dominar o mercado',
      features: [
        'Tudo no Pro, mais:',
        'IA customizada para seu nicho',
        'Análise preditiva de vendas',
        'Estratégia mensal personalizada',
        'Integração CRM (opcional)',
        'Coaching de conversão',
        'Consultoria exclusiva',
      ],
      cta: 'Agendar demo',
      badge: null,
    },
  ];

  const pains = [
    {
      icon: '📉',
      title: 'Leads frios que somem',
      description: 'Bate papo inicial. Depois? Silêncio. Enquanto isso, você perde oportunidades de comissão.',
    },
    {
      icon: '🌊',
      title: 'Excesso de concorrência',
      description: 'Inúmeros corretores vendendo a mesma coisa. Como se diferenciar?',
    },
    {
      icon: '⏰',
      title: 'Tempo que não existe',
      description: 'Criar conteúdo, fazer follow-up, buscar leads. Impossível fazer tudo sozinho.',
    },
    {
      icon: '📱',
      title: 'Dependência do Instagram',
      description: 'Algoritmo muda. Seu alcance cai. Sua geração de leads desaparece.',
    },
    {
      icon: '😰',
      title: 'Ansiedade por fechamento',
      description: 'Você quer vender MAIS. Mas não sabe por onde começar.',
    },
    {
      icon: '🎯',
      title: 'Dificuldade em diferenciar-se',
      description: 'Todos os corretores fazem a mesma coisa. Você é apenas mais um.',
    },
  ];

  const benefits = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Mais leads qualificados',
      description: 'A IA identifica compradores reais, não curiosos. Seu tempo vale mais.',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Aumento de conversão',
      description: '35% mais vendas fechadas com follow-up inteligente.',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Economia de tempo',
      description: '8+ horas de trabalho manual economizadas por semana.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Autoridade digital imediata',
      description: 'Conteúdo premium automático. Você aparenta ser maior que é.',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Vantagem competitiva',
      description: 'Enquanto outros corretores dormem, você está gerando vendas.',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'Menos ansiedade',
      description: 'Sistema automático = resultados previsíveis. Você dorme melhor.',
    },
  ];

  const testimonials = [
    {
      name: 'Marco Vieira',
      title: 'Corretor de Imóveis Premium - Itapema',
      image: '👨‍💼',
      quote: 'Passei de 2 vendas/mês para 7. A IA encontra os compradores antes que eu perceba que estão olhando.',
      metric: '+250% de vendas',
    },
    {
      name: 'Beatriz Costa',
      title: 'Dona de Imobiliária - Porto Belo',
      image: '👩‍💼',
      quote: 'Meus corretores economizam 10 horas/semana. A produtividade subiu 40%. Era impossível sem isso.',
      metric: '+40% produtividade',
    },
    {
      name: 'Felipe Santos',
      title: 'Corretor Especializado em Condomínios',
      image: '👨‍💼',
      quote: 'O follow-up automático fecha sozinho. Vendi 3 imóveis enquanto dormia. Sério.',
      metric: '3 vendas em 72h',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black bg-opacity-95 backdrop-blur-md border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center text-black font-bold text-sm">L</div>
              <span className="text-xl font-semibold tracking-tight">LeadLux SC</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#beneficios" className="text-sm text-gray-400 hover:text-white transition">Benefícios</a>
              <a href="#como-funciona" className="text-sm text-gray-400 hover:text-white transition">Como funciona</a>
              <a href="#prova-social" className="text-sm text-gray-400 hover:text-white transition">Clientes</a>
              <a href="#planos" className="text-sm text-gray-400 hover:text-white transition">Planos</a>
              <button className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-black rounded-lg font-semibold text-sm transition transform hover:scale-105">
                Teste grátis
              </button>
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed top-16 left-0 right-0 bg-black border-b border-gray-800 p-4 z-40">
          <div className="flex flex-col gap-4">
            <a href="#beneficios" className="text-sm text-gray-400 hover:text-white">Benefícios</a>
            <a href="#como-funciona" className="text-sm text-gray-400 hover:text-white">Como funciona</a>
            <a href="#prova-social" className="text-sm text-gray-400 hover:text-white">Clientes</a>
            <a href="#planos" className="text-sm text-gray-400 hover:text-white">Planos</a>
            <button className="w-full px-6 py-2 bg-amber-500 hover:bg-amber-600 text-black rounded-lg font-semibold text-sm transition">
              Teste grátis
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-6 px-4 py-2 bg-gray-900 border border-gray-800 rounded-full text-sm text-amber-500 font-medium">
              🚀 Powered by IA | Já ajudando +120 corretores
            </div>
            
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              Enquanto você<br />
              <span className="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">
                perde tempo com curiosos
              </span>
              <br />
              outros corretores<br />
              fecham vendas com IA.
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              A IA do LeadLux encontra seus compradores reais, cria conteúdo premium, automatiza follow-up e organiza tudo. Enquanto você dorme.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black rounded-lg font-semibold text-lg transition transform hover:scale-105 flex items-center justify-center gap-2">
                Teste grátis 14 dias
                <ArrowRight size={20} />
              </button>
              <a 
                href="https://wa.me/5547999999999?text=Quero%20saber%20mais%20sobre%20o%20LeadLux%20SC"
                className="px-8 py-4 border border-gray-700 hover:border-amber-500 text-white rounded-lg font-semibold text-lg transition flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 bg-gradient-to-br from-amber-500 to-gray-700 rounded-full border border-black"></div>
                ))}
              </div>
              <p>+120 corretores já gerando mais vendas</p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-gray-800 rounded-2xl p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-amber-500 text-sm font-semibold">
                  <Zap size={16} /> IA DETECTANDO LEADS
                </div>
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
                  <p className="text-gray-500 text-xs mb-2">LEAD DETECTADO AGORA</p>
                  <p className="text-white font-semibold">João Silva</p>
                  <p className="text-gray-400 text-sm">Visitou "Casarão Praia" 8 vezes esta semana</p>
                  <p className="text-amber-500 text-xs mt-2">QUALIFICAÇÃO: 94%</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-green-900 bg-opacity-20 border border-green-800 px-4 py-3 rounded-lg flex items-start gap-3">
                  <Check size={16} className="text-green-500 mt-0.5" />
                  <div>
                    <p className="text-white text-sm font-semibold">Follow-up automático</p>
                    <p className="text-green-400 text-xs">Mensagem enviada para João</p>
                  </div>
                </div>
                <div className="text-center text-gray-500 text-xs">
                  ✨ Tudo aconteceu em 47 segundos
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 bg-opacity-30 border-y border-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">As dores que você vive todo dia</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Você não é o único. Esses problemas matam a produtividade de 9 em cada 10 corretores. LeadLux resolve todos de uma vez.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pains.map((pain, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-amber-500 transition hover:bg-gray-900 hover:bg-opacity-80">
                <div className="text-3xl mb-4">{pain.icon}</div>
                <h3 className="font-bold text-lg mb-3">{pain.title}</h3>
                <p className="text-gray-400">{pain.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Aqui vem a solução</h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          LeadLux é a primeira plataforma que combina IA, automação e inteligência de mercado. Tudo integrado. Tudo funcionando. Tudo gerando vendas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
              <div className="w-12 h-12 bg-amber-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4 text-amber-500 text-xl">🤖</div>
              <h3 className="font-bold text-xl mb-3">IA encontra compradores reais</h3>
              <p className="text-gray-400">
                Analisa interações, histórico de navegação e comportamento. Identifica quem QUER comprar (não apenas quem "tá vendo").
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
              <div className="w-12 h-12 bg-amber-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4 text-amber-500 text-xl">✍️</div>
              <h3 className="font-bold text-xl mb-3">Conteúdo premium automático</h3>
              <p className="text-gray-400">
                IA cria posts em minutes, não horas. Seu Instagram fica ativo, você fica rico. Autoridade no piloto automático.
              </p>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-gray-800 rounded-2xl p-8 aspect-square flex flex-col justify-center">
            <div className="space-y-4 text-center">
              <div className="text-5xl font-bold text-amber-500">3X</div>
              <p className="text-gray-400">Mais leads em 30 dias</p>
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
              <div className="pt-4 space-y-3">
                <p className="text-gray-400 text-sm">Média comprovada em nossos clientes</p>
                <p className="text-xs text-gray-500">Fonte: dados coletados Jan-Apr 2024</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-gray-800 rounded-2xl p-8 aspect-square flex flex-col justify-center order-2 md:order-1">
            <div className="space-y-4">
              <div className="bg-gray-800 p-4 rounded-lg text-sm">
                <p className="text-gray-500 mb-2">WhatsApp → João Silva</p>
                <p className="text-white">E aí! Vi que você está muito interessado no Casarão Praia. Tenho 2 outros na mesma localização. Conversamos?</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-sm">
                <p className="text-gray-500 mb-2">Automação inteligente</p>
                <p className="text-white text-xs text-gray-400">Enviado em tempo ideal + follow-up agendado</p>
              </div>
            </div>
          </div>

          <div className="space-y-6 order-1 md:order-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
              <div className="w-12 h-12 bg-amber-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4 text-amber-500 text-xl">💬</div>
              <h3 className="font-bold text-xl mb-3">Follow-up automático no WhatsApp</h3>
              <p className="text-gray-400">
                Mensagens inteligentes em tempo perfeito. Não assustam. Vendem. Sem você gastar 2 horas digitando.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
              <div className="w-12 h-12 bg-amber-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4 text-amber-500 text-xl">📊</div>
              <h3 className="font-bold text-xl mb-3">Painel inteligente em tempo real</h3>
              <p className="text-gray-400">
                Vê tudo de uma tela. Quem são seus melhores leads, qual imóvel tá "quente", quanto já ganhou este mês.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="como-funciona" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 bg-opacity-30 border-y border-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Como funciona em 4 passos</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Simples demais? Sim. Rápido demais? Também. Assim funciona a IA.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Conecte Instagram', desc: 'Link sua conta em 30 segundos' },
              { step: '02', title: 'IA encontra compradores', desc: 'Análise automática de leads' },
              { step: '03', title: 'Receba alertas', desc: 'Notificação de lead quente' },
              { step: '04', title: 'Feche mais vendas', desc: 'Follow-up automático gera venda' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center relative z-10">
                  <div className="w-16 h-16 bg-amber-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-amber-500">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-amber-500 to-transparent z-0"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">O que você ganha</h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Não é só sobre tecnologia. É sobre sua vida melhorar em 30 dias.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-amber-500 transition">
              <div className="text-amber-500 mb-4">{benefit.icon}</div>
              <h3 className="font-bold text-lg mb-3">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="prova-social" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 bg-opacity-30 border-y border-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Quem já está usando</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Não acredite em mim. Acredite nos números reais.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-amber-500 bg-opacity-20 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-gray-400 text-sm">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                <div className="pt-6 border-t border-gray-800">
                  <p className="text-amber-500 font-bold text-lg">{testimonial.metric}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planos" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Escolha seu plano</h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Todos incluem IA, automação e suporte. Só muda o que você ganha com cada um.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl transition transform hover:scale-105 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-gray-900 to-black border-2 border-amber-500 shadow-2xl shadow-amber-500/20 md:scale-105'
                  : 'bg-gray-900 border border-gray-800'
              } p-8`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-500 text-black px-6 py-2 rounded-full text-xs font-bold">
                  {plan.badge}
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-gray-400 text-sm ml-2">/mês</span>
              </div>

              <button className={`w-full py-3 rounded-lg font-bold mb-8 transition ${
                plan.highlighted
                  ? 'bg-amber-500 hover:bg-amber-600 text-black'
                  : 'border border-gray-700 hover:border-amber-500 text-white'
              }`}>
                {plan.cta}
              </button>

              <div className="space-y-4">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center">
          <p className="text-gray-400 mb-2">Todas as versões incluem:</p>
          <p className="text-white font-semibold">Teste grátis 14 dias. Sem cartão de crédito. Sem compromisso.</p>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 via-black to-gray-900 border-y border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            O mercado mudou.<br />
            <span className="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">
              Quem usa IA fecha primeiro.
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Você pode continuar fazendo tudo manualmente. Ou pode começar agora e estar 3 meses à frente de seus concorrentes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-12 py-4 bg-amber-500 hover:bg-amber-600 text-black rounded-lg font-bold text-lg transition transform hover:scale-105 flex items-center justify-center gap-2">
              Comece o teste grátis
              <ArrowRight size={20} />
            </button>
            <a 
              href="https://wa.me/5547999999999?text=Quero%20saber%20mais%20sobre%20o%20LeadLux%20SC"
              className="px-12 py-4 border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black rounded-lg font-bold text-lg transition"
            >
              Fale com um especialista
            </a>
          </div>

          <p className="text-gray-500 text-sm mt-8">
            ✨ Primeiros 50 usuários ganham 1 mês grátis no plano Pro
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center text-black font-bold">L</div>
                <span className="font-bold">LeadLux SC</span>
              </div>
              <p className="text-gray-500 text-sm">IA para corretores que querem vender MAIS.</p>
            </div>
            <div>
              <p className="font-bold mb-4 text-sm">Produto</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#planos" className="hover:text-white transition">Preços</a></li>
                <li><a href="#" className="hover:text-white transition">Casos de uso</a></li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-4 text-sm">Empresa</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-4 text-sm">Legal</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
              <p>&copy; 2024 LeadLux SC. Todos os direitos reservados.</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition">Instagram</a>
                <a href="#" className="hover:text-white transition">WhatsApp</a>
                <a href="#" className="hover:text-white transition">Email</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating CTA Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-amber-500 hover:bg-amber-600 text-black rounded-full flex items-center justify-center shadow-lg text-xl transition transform hover:scale-110 z-40">
        💬
      </button>
    </div>
  );
};

export default LeadLuxLanding;
