import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, ChevronRight, MapPin, Pause, Play } from 'lucide-react';

const UPeULanding = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const heroSlides = [
    {
      title: "DEL MUNDO",
      subtitle: "Se parte de este cambio",
      description: "Líderes con principios UPEU",
      bgGradient: "from-blue-900/80 to-cyan-500/60"
    },
    {
      title: "SOSTENIBLE",
      subtitle: "Educación de calidad",
      description: "Formando profesionales íntegros",
      bgGradient: "from-emerald-900/80 to-teal-500/60"
    },
    {
      title: "INNOVACIÓN",
      subtitle: "Tecnología educativa",
      description: "Campus digital moderno",
      bgGradient: "from-indigo-900/80 to-blue-500/60"
    }
  ];

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isPaused]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2">
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="https://play-lh.googleusercontent.com/wwlUrHm8DGnWtn5Ls4OQ5TfIJ1xwbNJIM7gmisXi2QjMGEVcNDp5KwmTem98hBONAXk=w600-h300-pc0xffffff-pd"
                    alt="Logo"
                    className="object-cover w-8 h-8"
                  />
                </div>
                <span className="text-slate-900 font-bold text-xl">UPeU</span>
              </div>
            </div>
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-white hover:text-cyan-400 transition-colors">Admisión</a>
              <a href="#" className="text-white hover:text-cyan-400 transition-colors">Plan académico</a>
              <a href="#" className="text-white hover:text-cyan-400 transition-colors">Consultas</a>
            </nav>
            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="text-white hover:text-cyan-400 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-white hover:text-cyan-400 transition-colors md:hidden">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] mt-16 overflow-hidden">
        {/* === VIDEO DE FONDO === */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            style={{
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              objectFit: 'cover',
              zIndex: 0,
            }}
            src="https://res.cloudinary.com/df6m46xxz/video/upload/v1759633727/Grabaci%C3%B3n_2025-10-01_181312_gwllwh.mp4"
          />
          {/* Overlay opcional para dar contraste */}
          <div className="absolute inset-0 bg-slate-900/40 pointer-events-none" />
        </div>
        {/* Contenido del hero */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl">
            <h1 className={`text-7xl md:text-8xl font-bold text-white mb-4 transition-all duration-1000 bg-gradient-to-r ${heroSlides[currentSlide].bgGradient} bg-clip-text text-transparent`}>
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-2xl md:text-3xl text-white mb-2 animate-fade-in">
              {heroSlides[currentSlide].subtitle}
            </p>
            <p className="text-xl md:text-2xl text-cyan-300 mb-8 animate-fade-in">
              {heroSlides[currentSlide].description}
            </p>
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg"
              onClick={() => navigate('/log')}
            >
              Iniciar sesión
            </button>
          </div>
        </div>

        {/* Pause/Play Button */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-3 rounded-full transition-all"
        >
          {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
                }`}
            />
          ))}
        </div>
      </section>

      {/* Explore Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 relative overflow-hidden group">
                <img
                  src="https://upeu.edu.pe/wp-content/uploads/2023/10/SAVE_20231014_143826-1080x675.jpg"
                  alt="Campus UPeU"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg bg-yellow-400 px-4 py-2 rounded-lg">
                  explore
                </div>
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-3">Explore UPeU</h2>
                <p className="text-cyan-600 mb-6">Conoce nuestras instalaciones</p>
                <button className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-semibold group">
                  <span>Nueva fecha</span>
                  <div className="bg-cyan-600 text-white rounded-full p-1 group-hover:translate-x-1 transition-transform">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Locations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Lima Campus */}
              <div className="relative group overflow-hidden h-80">
                <img
                  src="https://files.adventistas.org/noticias/es/2016/03/30223025/aniversario1.jpg"
                  alt="Sede Lima"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute top-6 left-6 flex items-center gap-2 text-white">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold text-lg">Sede LIMA</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold opacity-30">UPeU</div>
                </div>
                {/* Flags decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-16 flex overflow-hidden">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-red-600 to-transparent opacity-20"></div>
                  ))}
                </div>
              </div>

              {/* Tarapoto Campus */}
              <div className="relative group overflow-hidden h-80">
                <img
                  src="https://upeu.edu.pe/wp-content/uploads/2023/06/campus-tarapoto.webp"
                  alt="Filial Tarapoto"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute top-6 right-6 flex items-center gap-2 text-white">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold text-lg">Filial TARAPOTO</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold opacity-30">UPeU</div>
                </div>
                <div className="absolute bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                  UNIVERSIDAD PERUANA UNIÓN
                </div>
              </div>

              {/* Juliaca Campus */}
              <div className="relative group overflow-hidden h-80">
                <img
                  src="https://upeu.edu.pe/wp-content/uploads/2022/04/campus-juliaca.jpeg"
                  alt="Filial Juliaca"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute top-6 right-6 flex items-center gap-2 text-white">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold text-lg">Filial JULIACA</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold opacity-30">UPeU</div>
                </div>
                <div className="absolute bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                  UNIVERSIDAD PERUANA UNIÓN
                </div>
              </div>
            </div>

            {/* Center Logo Overlay */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl px-12 py-6 rotate-[-5deg] hover:rotate-0 transition-transform duration-300">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                UPeU
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 bg-slate-900 text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-white mb-4">
            Únete a la comunidad UPeU
          </h3>
          <p className="text-slate-300 mb-8">
            Formamos líderes con principios para transformar el mundo
          </p>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg">
            Más información
          </button>
        </div>
      </section>
    </div>
  );
};

export default UPeULanding;