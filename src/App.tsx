import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ChevronRight, Settings, TrendingUp, ShieldCheck, Zap, ArrowUpRight, CheckCircle2, ChevronDown, Menu, X, Cpu, Gauge, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';

// --- CUSTOM COMPONENTS ---

const SectionHeading = ({ subtitle, title, dark = true }: { subtitle: string; title: React.ReactNode; dark?: boolean }) => (
  <div className="mb-16 md:mb-24 relative z-10">
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase mb-4 ${dark ? 'text-[#BFCCD9]' : 'text-[#6D7B8D]'}`}
    >
      <span className="w-8 h-px bg-current"></span>
      {subtitle}
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-4xl md:text-6xl font-space font-bold tracking-tight leading-[1.1] ${dark ? 'text-white' : 'text-[#0F2A40]'}`}
    >
      {title}
    </motion.h2>
  </div>
);

// --- MAIN APP ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Parallax effects
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0F2A40] text-[#BFCCD9] font-inter selection:bg-[#BFCCD9] selection:text-[#0F2A40] overflow-x-hidden">
      
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#6D7B8D] to-[#BFCCD9] origin-left z-50" style={{ scaleX }} />

      {/* --- NAVIGATION --- */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-[#0F2A40]/90 backdrop-blur-md border-b border-[#6D7B8D]/20 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#BFCCD9] to-[#6D7B8D] flex items-center justify-center text-[#0F2A40] font-bold text-xl leading-none">M</div>
            <span className="text-xl font-space font-bold tracking-tight text-white">Moldemat<span className="text-[#BFCCD9] font-light">SRL</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            {['Servicios', 'Tecnología', 'El Problema', 'Casos Reales'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[#BFCCD9]/70 hover:text-white transition-colors duration-300 relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#BFCCD9] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <button className="px-6 py-2.5 rounded-sm border border-[#BFCCD9]/30 text-white hover:bg-[#BFCCD9]/10 transition-all duration-300 font-semibold tracking-wide flex items-center gap-2 group">
              Consulta Técnica
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#0F2A40] z-30 pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            {['Servicios', 'Tecnología', 'El Problema', 'Casos Reales'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => setMobileMenuOpen(false)} className="text-3xl font-space font-light text-white border-b border-[#6D7B8D]/20 pb-4">
                {item}
              </a>
            ))}
            <button className="mt-8 px-6 py-4 w-full bg-white text-[#0F2A40] rounded-sm font-bold text-lg">
              Consulta Técnica Inmediata
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION (VISUAL HOOK) --- */}
      <section className="relative h-[100svh] min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0F2A40] z-0" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a3f5f] via-[#0F2A40] to-[#0F2A40] opacity-70" />
          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdib3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNGwtMi0yIDEuNC0xLjRMMzYgMzJ2MnoiIGZpbGw9IiM2RDdCOEQiIGZpbGwtb3BhY2l0eT0iMC4xNSIvPjwvZz48L3N2Zz4=')] opacity-20" />
          
          {/* Animated Particles/Lines simulating CNC Precision */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] rounded-full border border-[#6D7B8D]/10 border-dashed opacity-50"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full border border-[#BFCCD9]/10 opacity-40"
          />
        </div>

        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-20"
        >
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6D7B8D]/20 border border-[#BFCCD9]/20 text-[#BFCCD9] text-xs font-semibold tracking-widest uppercase mb-8 backdrop-blur-sm"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Ingeniería Argentina Nivel Global
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-space font-bold text-white tracking-tighter leading-[0.9] mb-8"
            >
              INGENIERÍA DE PRECISIÓN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#BFCCD9] to-[#6D7B8D]">PARA UN FUTURO SÓLIDO.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg md:text-xl text-[#BFCCD9]/90 max-w-2xl font-light leading-relaxed mb-10"
            >
              Olvídate de las matrices obsoletas que retrasan tu producción. Moldemat SRL combina ingeniería de vanguardia y respuesta ágil para asegurar que tu línea de producción <strong>nunca se detenga</strong>.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="px-8 py-4 bg-white text-[#0F2A40] hover:bg-[#BFCCD9] transition-all duration-300 font-bold tracking-wide flex items-center justify-center gap-3 group rounded-sm shadow-[0_0_40px_rgba(191,204,217,0.15)] hover:shadow-[0_0_60px_rgba(191,204,217,0.3)]">
                Blindar mi producción
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-[#6D7B8D] text-white hover:bg-[#6D7B8D]/20 transition-all duration-300 font-medium tracking-wide rounded-sm flex items-center justify-center gap-3 group">
                Conocer la tecnología
                <Cpu className="w-5 h-5 opacity-70" />
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#6D7B8D]"
        >
          <span className="text-xs uppercase tracking-widest font-semibold">Descubrir</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#6D7B8D] to-transparent" />
        </motion.div>
      </section>

      {/* --- THE PROBLEM (ATTACKING COMPETITORS) --- */}
      <section id="el-problema" className="py-24 md:py-32 relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            dark={false}
            subtitle="El estándar de la industria ha fallado" 
            title={<>La matricería obsoleta<br/>está sangrando tus márgenes.</>} 
          />

          {/* BENTO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Weakness 1: Obsolete Design/Tech */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 bg-[#F3F5F7] rounded-2xl p-8 md:p-12 flex flex-col justify-between group hover:bg-[#E9EDF1] transition-colors"
            >
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6">
                <Settings className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-space font-bold text-[#0F2A40] mb-3">Tolerancia Cero a la Obsolescencia</h3>
                <p className="text-[#6D7B8D] leading-relaxed max-w-md">
                  Tus competidores (y tus proveedores actuales) siguen usando diseños web y tecnologías de los 90s. Si su imagen es obsoleta, <strong>imagina sus matrices</strong>. Nosotros nacimos en el presente para fabricar el futuro.
                </p>
              </div>
            </motion.div>

            {/* Weakness 2: Slow Response / Non-agile */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#0F2A40] rounded-2xl p-8 flex flex-col justify-between text-white relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 text-white/5">
                <Gauge className="w-48 h-48" />
              </div>
              <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 border border-white/10">
                <Zap className="w-7 h-7 text-[#BFCCD9]" />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-space font-bold mb-3">Agilidad Absoluta</h3>
                <p className="text-[#BFCCD9] text-sm leading-relaxed">
                  Las fluctuaciones del mercado destrozan a los lentos. Nuestra capacidad de respuesta es un arma táctica para tu negocio.
                </p>
              </div>
            </motion.div>

            {/* Weakness 3: No Strategy / Unreliable */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#F3F5F7] rounded-2xl p-8 flex flex-col justify-between group hover:bg-[#E9EDF1] transition-colors"
            >
              <div className="w-14 h-14 bg-[#BFCCD9]/30 text-[#0F2A40] rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-space font-bold text-[#0F2A40] mb-3">Competitividad Global</h3>
                <p className="text-[#6D7B8D] text-sm leading-relaxed">
                  Fabricación local (Argentina) con estándares internacionales. No dejes tu producción en manos de improvisados sin estrategia.
                </p>
              </div>
            </motion.div>

            {/* Positive UVP Contrast */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-2 bg-[#0F2A40] rounded-2xl p-8 md:p-12 flex flex-col justify-center text-white bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-[#1a3f5f] to-[#0F2A40]"
            >
              <h3 className="text-3xl md:text-4xl font-space font-bold mb-4">La Solución Moldemat</h3>
              <ul className="grid sm:grid-cols-2 gap-4 mt-4">
                {[
                  'Ingeniería de vanguardia comprobada', 
                  'Respuesta ágil a fluctuaciones', 
                  'Máxima calidad de terminación', 
                  'Fiabilidad extrema (99.9% uptime)'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#BFCCD9]">
                    <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- THE SOLUTION / TECH SHOWCASE (SPLIT LAYOUT) --- */}
      <section id="tecnologia" className="py-24 md:py-32 relative border-t border-[#6D7B8D]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading 
                subtitle="El ADN de Moldemat" 
                title="Diseñamos el margen competitivo que te falta." 
              />
              <p className="text-xl text-[#BFCCD9] mb-8 font-light leading-relaxed">
                Tus competidores como <span className="line-through opacity-50">DP Matricería</span> o <span className="line-through opacity-50">Establecimiento Gb</span> están atrapados en el pasado. Su lentitud es tu ventaja. 
                <br/><br/>
                En <strong>Moldemat SRL</strong>, integramos software de diseño paramétrico avanzado con maquinaria de ultra-precisión para entregarte matrices que no solo moldean plástico o metal, sino que <strong>moldean tu dominio en el mercado</strong>.
              </p>
              
              <div className="space-y-6 mb-10">
                {[
                  { title: "Precisión Micrométrica", desc: "Tolerancias estrictas para piezas que ensamblan a la perfección al primer intento." },
                  { title: "Materiales High-End", desc: "Aceros tratados térmicamente para una durabilidad que destroza promedios." },
                  { title: "Iteración Ultra-rápida", desc: "Ajustes de diseño en tiempo récord. Si el mercado gira, giramos contigo." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-[#6D7B8D]/20 border border-[#BFCCD9]/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg">{feature.title}</h4>
                      <p className="text-[#6D7B8D] leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Visual Tech Simulation (Interactive) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-[4/5] bg-gradient-to-br from-[#1a3f5f] to-[#0a1c2b] rounded-3xl border border-[#6D7B8D]/30 overflow-hidden flex items-center justify-center group"
            >
              {/* Decorative Tech Rings */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute w-[150%] h-[150%] border-[0.5px] border-[#6D7B8D]/20 rounded-full border-dashed"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute w-[120%] h-[120%] border border-[#BFCCD9]/10 rounded-full"
              />
              
              {/* Center Element simulating a Mold Core */}
              <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 bg-[#0F2A40] border-4 border-[#BFCCD9]/30 rounded-2xl shadow-[0_0_50px_rgba(191,204,217,0.1)] flex items-center justify-center overflow-hidden transition-transform duration-700 group-hover:scale-105 group-hover:shadow-[0_0_80px_rgba(191,204,217,0.2)]">
                {/* Simulated topographical depth */}
                <div className="absolute inset-4 border border-[#6D7B8D]/40 rounded-xl" />
                <div className="absolute inset-8 border border-[#6D7B8D]/60 rounded-lg" />
                <div className="absolute inset-12 border border-[#BFCCD9]/80 rounded-md bg-[#BFCCD9]/10 backdrop-blur-md flex items-center justify-center">
                  <Cpu className="w-10 h-10 text-white animate-pulse" />
                </div>
              </div>

              {/* Floating Data Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg text-white font-space text-sm shadow-xl"
              >
                Tolerancia: ±0.005mm
              </motion.div>
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-16 left-10 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg text-white font-space text-sm shadow-xl"
              >
                Acero H13 Tratado
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SOCIAL PROOF / STATS --- */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-gray-200">
            {[
              { label: "Años de Liderazgo", value: "15+" },
              { label: "Matrices Entregadas", value: "850+" },
              { label: "Precisión Estructural", value: "99.9%" },
              { label: "Clientes Satisfechos", value: "100%" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center justify-center text-center px-4"
              >
                <div className="text-4xl md:text-6xl font-space font-bold text-[#0F2A40] mb-2">{stat.value}</div>
                <div className="text-sm font-semibold tracking-wide text-[#6D7B8D] uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- AGGRESSIVE CTA --- */}
      <section className="relative py-32 overflow-hidden">
        {/* BG Setup */}
        <div className="absolute inset-0 bg-[#0F2A40]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a3f5f] to-transparent opacity-80" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <ShieldCheck className="w-16 h-16 text-white mx-auto opacity-80" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-space font-bold text-white mb-6 leading-tight"
          >
            Deja que tu competencia siga improvisando. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BFCCD9] to-white">Tú asegura tu futuro.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-[#6D7B8D] mb-12 max-w-2xl mx-auto font-light"
          >
            Agenda una reunión técnica hoy mismo. Analizaremos tu necesidad y diseñaremos la matriz que multiplicará tu rentabilidad.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button className="px-10 py-5 bg-white text-[#0F2A40] hover:bg-[#BFCCD9] hover:scale-105 transition-all duration-300 font-bold text-lg tracking-wide rounded-sm shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center justify-center gap-3 group">
              Iniciar Proyecto Ahora
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            <button className="px-10 py-5 border-2 border-[#6D7B8D] text-white hover:bg-[#6D7B8D]/20 transition-all duration-300 font-bold text-lg tracking-wide rounded-sm flex items-center justify-center gap-3">
              Ver Catálogo Técnico
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#0a1c2b] pt-20 pb-10 border-t border-[#6D7B8D]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#BFCCD9] to-[#6D7B8D] flex items-center justify-center text-[#0F2A40] font-bold text-xl leading-none">M</div>
                <span className="text-2xl font-space font-bold tracking-tight text-white">Moldemat<span className="text-[#BFCCD9] font-light">SRL</span></span>
              </div>
              <p className="text-[#6D7B8D] max-w-sm mb-6 leading-relaxed">
                Ingeniería de precisión para un futuro sólido. Destruyendo el estándar obsoleto de la industria argentina.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholders */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border border-[#6D7B8D]/30 flex items-center justify-center text-[#BFCCD9] hover:bg-[#6D7B8D]/20 hover:text-white transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-current rounded-sm opacity-50"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-space font-bold mb-6 tracking-wider uppercase text-sm">Navegación</h4>
              <ul className="space-y-4 text-[#6D7B8D]">
                {['Servicios', 'Tecnología', 'Nosotros', 'Contacto'].map(link => (
                  <li key={link}><a href="#" className="hover:text-white transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-space font-bold mb-6 tracking-wider uppercase text-sm">Contacto</h4>
              <ul className="space-y-4 text-[#6D7B8D]">
                <li>info@moldemat.com.ar</li>
                <li>+54 11 1234-5678</li>
                <li>Buenos Aires, Argentina</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[#6D7B8D]/20 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#6D7B8D]/60">
            <p>© 2026 Moldemat SRL. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
