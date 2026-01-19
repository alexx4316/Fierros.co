import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-12">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-xl">M</span>
              </div>
              <span className="font-display text-xl font-bold">MaquinariaCO</span>
            </div>
            <p className="text-secondary-foreground/80 text-sm">
              El marketplace líder en compra y venta de maquinaria pesada y repuestos en Colombia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Excavadoras</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Retroexcavadoras</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Bulldozers</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Repuestos</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Publicar Anuncio</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Soporte</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Centro de Ayuda</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Cómo Vender</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Política de Privacidad</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-secondary-foreground/80">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                Bogotá, Colombia
              </li>
              <li className="flex items-center gap-2 text-secondary-foreground/80">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                +57 300 123 4567
              </li>
              <li className="flex items-center gap-2 text-secondary-foreground/80">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                info@maquinariaco.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} MaquinariaCO. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
