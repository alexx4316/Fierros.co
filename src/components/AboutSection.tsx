import { Building2, Target, Users, Award } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Quiénes Somos */}
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-secondary mb-8 text-center">
              ¿Quiénes Somos?
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground text-center mb-8 leading-relaxed">
              Somos la plataforma líder en compra y venta de maquinaria pesada y repuestos en Colombia.
              Con años de experiencia en el sector, conectamos a vendedores y compradores de equipos
              de construcción, minería y agricultura en todo el país.
            </p>
          </div>

          {/* Qué Hacemos */}
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-secondary mb-8 text-center">
              ¿Qué Hacemos?
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground text-center mb-12 leading-relaxed">
              Facilitamos el proceso de compra y venta de maquinaria pesada, ofreciendo una plataforma
              segura, confiable y fácil de usar para que encuentres exactamente lo que necesitas.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl text-secondary mb-3">
                  Amplio Catálogo
                </h3>
                <p className="text-base md:text-lg text-muted-foreground">
                  Miles de equipos verificados de todas las marcas y categorías
                </p>
              </div>

              <div className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl text-secondary mb-3">
                  Búsqueda Precisa
                </h3>
                <p className="text-base md:text-lg text-muted-foreground">
                  Filtros avanzados para encontrar exactamente lo que necesitas
                </p>
              </div>

              <div className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl text-secondary mb-3">
                  Comunidad Activa
                </h3>
                <p className="text-base md:text-lg text-muted-foreground">
                  Conectamos compradores y vendedores de todo Colombia
                </p>
              </div>

              <div className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl text-secondary mb-3">
                  Confianza Total
                </h3>
                <p className="text-base md:text-lg text-muted-foreground">
                  Verificamos cada anuncio para garantizar tu seguridad
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
