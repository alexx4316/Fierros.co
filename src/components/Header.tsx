import { Search, Plus, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-xl">M</span>
            </div>
            <span className="hidden sm:block font-display text-xl font-bold text-secondary">
              MaquinariaCO
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 ml-8">
            <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-secondary transition-colors">
              Inicio
            </Link>
            <Link to="/marketplace" className="text-sm font-medium text-muted-foreground hover:text-secondary transition-colors">
              Marketplace
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar excavadoras, retroexcavadoras, repuestos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-search pl-10"
              />
            </div>
          </div>

          {/* Actions - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/dashboard">
              <Button variant="cta" size="default" className="gap-2">
                <Plus className="w-4 h-4" />
                Publicar Anuncio
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="default" className="gap-2">
                <User className="w-4 h-4" />
                Ingresar
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-secondary hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar maquinaria..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-search pl-10"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card animate-fade-in">
          <div className="container py-4 space-y-3">
            <Link to="/dashboard" className="block">
              <Button variant="cta" size="lg" className="w-full gap-2">
                <Plus className="w-5 h-5" />
                Publicar Anuncio
              </Button>
            </Link>
            <Link to="/login" className="block">
              <Button variant="outline" size="lg" className="w-full gap-2">
                <User className="w-5 h-5" />
                Ingresar / Registrarse
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
