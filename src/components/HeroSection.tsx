import heroImage from '@/assets/hero-construction.jpg';
import { Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-[400px] md:min-h-[500px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="container relative z-10 py-12 md:py-20">
        <div className="max-w-2xl space-y-6">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground leading-tight animate-fade-in">
            Maquinaria Pesada y Repuestos en Colombia
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground/90 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            El marketplace #1 para comprar y vender excavadoras, retroexcavadoras, bulldozers y repuestos en todo el país.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Link to="/marketplace">
              <Button variant="cta" size="lg" className="gap-2">
                <Search className="w-5 h-5" />
                Explorar Maquinaria
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="secondary" size="lg" className="gap-2">
                Vender mi Equipo
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 pt-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div>
              <span className="block text-2xl md:text-3xl font-bold text-primary">2,500+</span>
              <span className="text-sm text-secondary-foreground/80">Equipos disponibles</span>
            </div>
            <div>
              <span className="block text-2xl md:text-3xl font-bold text-primary">850+</span>
              <span className="text-sm text-secondary-foreground/80">Vendedores activos</span>
            </div>
            <div>
              <span className="block text-2xl md:text-3xl font-bold text-primary">32</span>
              <span className="text-sm text-secondary-foreground/80">Departamentos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
