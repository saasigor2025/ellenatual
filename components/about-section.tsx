import { Heart, Sparkles, Target, Users, Zap, Brain } from "lucide-react"
import { TherapyCarousel } from "./therapy-carousel"

export function AboutSection() {
  const features = [
    {
      icon: Sparkles,
      title: "Energia Vital",
      description: "Desperta e harmoniza a tua energia Kundalini de forma consciente e segura.",
    },
    {
      icon: Brain,
      title: "Expansão da Consciência",
      description: "Eleva tua frequência vibracional e reconecta-te com tua essência divina.",
    },
    {
      icon: Heart,
      title: "Cura Profunda",
      description: "Libera bloqueios emocionais, físicos e energéticos acumulados.",
    },
    {
      icon: Target,
      title: "Propósito Elevado",
      description: "Alinha-te ao teu propósito mais alto e manifesta tua luz interior.",
    },
    {
      icon: Users,
      title: "Facilita em Outros",
      description: "Aprende a conduzir o despertar da Kundalini em outras pessoas.",
    },
    {
      icon: Zap,
      title: "Transformação Real",
      description: "Experiência prática que transforma profundamente tua vida e caminho espiritual.",
    },
  ]

  return (
    <section id="sobre" className="relative py-20 lg:py-32 bg-[#F2E7DD]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#C9A27D]/15 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-[#8A5B3D]/12 blur-3xl animate-float-slow" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-6 max-w-3xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8A5B3D]/15 text-[#4A2F1D] text-sm font-semibold uppercase tracking-wider">
              Sobre a Formação
            </div>
            <h2 className="font-serif font-bold text-5xl md:text-6xl text-[#4A2F1D]">O Que É a Kundalini?</h2>
            <p className="text-lg text-[#3B2A23] leading-relaxed">
              A Kundalini é a tua energia vital, o poder criador e transformador que habita em cada ser. Quando
              desperta, ela ascende pelos chakras, purificando bloqueios, expandindo a consciência e elevando tua
              vibração. Reconectando-te com tua essência e com a energia divina que flui em tudo o que existe.
            </p>
          </div>

          {/* Image Carousel */}
          <TherapyCarousel />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-8 space-y-4 bg-white rounded-[1.25rem] shadow-md hover:shadow-lg transition-all duration-300 card-3d border border-[#E5D5C8] animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-[#8A5B3D]/12 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-[#8A5B3D]" />
                </div>
                <h3 className="font-serif font-semibold text-xl text-[#4A2F1D]">{feature.title}</h3>
                <p className="text-[#3B2A23]/75 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="p-12 md:p-16 bg-gradient-to-br from-[#8A5B3D] to-[#6B5647] rounded-[1.25rem] text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-10 right-10 opacity-8">
              <Sparkles className="w-32 h-32 text-white" />
            </div>
            <div className="max-w-3xl mx-auto space-y-8 relative z-10">
              <div className="w-20 h-20 rounded-full bg-white/12 backdrop-blur-sm flex items-center justify-center mx-auto">
                <Sparkles className="w-10 h-10 text-[#D9B27A]" />
              </div>
              <h3 className="font-serif font-bold text-4xl text-center">Método 100% Seguro</h3>
              <div className="space-y-6 text-lg">
                <div className="flex items-start gap-4 max-w-2xl mx-auto">
                  <Zap className="w-7 h-7 text-[#D9B27A] shrink-0 mt-1" />
                  <p className="leading-relaxed text-white/95">
                    A Formação em Ativação da Kundalini é um método 100% seguro, que te ensina a compreender e a
                    conduzir essa energia de forma consciente e amorosa.
                  </p>
                </div>
                <div className="flex items-start gap-4 max-w-2xl mx-auto">
                  <Heart className="w-7 h-7 text-[#D9B27A] shrink-0 mt-1" />
                  <p className="leading-relaxed text-white/95">
                    Durante o processo, tu aprende a despertar e harmonizar a tua própria energia, e também a facilitar
                    o despertar da Kundalini em outras pessoas, tornando-te um canal de transformação, cura e reconexão
                    espiritual.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
