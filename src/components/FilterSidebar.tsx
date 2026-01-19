import { useState } from 'react';
import { ChevronDown, ChevronUp, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const FilterSection = ({ title, children, defaultOpen = true }: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="border-b border-border pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2 text-left font-semibold text-secondary hover:text-primary transition-colors"
      >
        {title}
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {isOpen && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
};

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const brands = ['Caterpillar', 'Komatsu', 'John Deere', 'Volvo', 'Hitachi', 'Case', 'JCB', 'Hyundai'];
const types = ['Excavadoras', 'Retroexcavadoras', 'Bulldozers', 'Cargadores', 'Motoniveladoras', 'Repuestos'];
const locations = ['Bogotá D.C.', 'Antioquia', 'Valle del Cauca', 'Atlántico', 'Cundinamarca', 'Santander', 'Bolívar'];

const FilterSidebar = ({ isOpen, onClose }: FilterSidebarProps) => {
  const [yearRange, setYearRange] = useState([2010, 2024]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  const toggleFilter = (value: string, selected: string[], setSelected: (v: string[]) => void) => {
    if (selected.includes(value)) {
      setSelected(selected.filter(v => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const clearFilters = () => {
    setYearRange([2010, 2024]);
    setSelectedBrands([]);
    setSelectedTypes([]);
    setSelectedLocations([]);
  };

  const hasActiveFilters = selectedBrands.length > 0 || selectedTypes.length > 0 || selectedLocations.length > 0;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-secondary/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:sticky top-0 left-0 h-screen lg:h-auto lg:top-20 z-50 lg:z-0
          w-80 max-w-[85vw] lg:w-72 xl:w-80
          bg-card border-r lg:border border-border lg:rounded-xl
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
        `}
      >
        <div className="p-4 lg:p-5 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-primary" />
              <h2 className="font-display font-bold text-lg text-secondary">Filtros</h2>
            </div>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <button 
                  onClick={clearFilters}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Limpiar
                </button>
              )}
              <button onClick={onClose} className="lg:hidden p-1 hover:bg-muted rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Type Filter */}
          <FilterSection title="Tipo de Equipo">
            <div className="flex flex-wrap gap-2">
              {types.map(type => (
                <button
                  key={type}
                  onClick={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                  className={`filter-badge ${selectedTypes.includes(type) ? 'active' : ''}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* Brand Filter */}
          <FilterSection title="Marca">
            <div className="flex flex-wrap gap-2">
              {brands.map(brand => (
                <button
                  key={brand}
                  onClick={() => toggleFilter(brand, selectedBrands, setSelectedBrands)}
                  className={`filter-badge ${selectedBrands.includes(brand) ? 'active' : ''}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* Year Filter */}
          <FilterSection title="Año">
            <div className="px-2 pt-2">
              <Slider
                value={yearRange}
                onValueChange={setYearRange}
                min={1990}
                max={2024}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                <span>{yearRange[0]}</span>
                <span>{yearRange[1]}</span>
              </div>
            </div>
          </FilterSection>

          {/* Location Filter */}
          <FilterSection title="Ubicación">
            <div className="flex flex-wrap gap-2">
              {locations.map(location => (
                <button
                  key={location}
                  onClick={() => toggleFilter(location, selectedLocations, setSelectedLocations)}
                  className={`filter-badge ${selectedLocations.includes(location) ? 'active' : ''}`}
                >
                  {location}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* Apply Button - Mobile */}
          <div className="lg:hidden pt-4">
            <Button variant="cta" size="lg" className="w-full" onClick={onClose}>
              Ver Resultados
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default FilterSidebar;
