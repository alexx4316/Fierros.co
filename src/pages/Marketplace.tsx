import { useState } from 'react';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import FilterSidebar from '@/components/FilterSidebar';
import MachineryCard from '@/components/MachineryCard';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Footer from '@/components/Footer';

import excavatorImg from '@/assets/machinery/excavator-cat.jpg';
import backhoeImg from '@/assets/machinery/backhoe-komatsu.jpg';
import bulldozerImg from '@/assets/machinery/bulldozer-deere.jpg';
import sparePartsImg from '@/assets/machinery/spare-parts.jpg';

// Sample data
const machineryListings = [
    {
        id: '1',
        image: excavatorImg,
        title: 'Excavadora Caterpillar 320D LRR',
        brand: 'Caterpillar',
        year: 2019,
        hours: 4500,
        price: 385000000,
        location: 'Bogotá',
        type: 'Excavadora',
    },
    {
        id: '2',
        image: backhoeImg,
        title: 'Retroexcavadora Komatsu WB97S-5',
        brand: 'Komatsu',
        year: 2020,
        hours: 3200,
        price: 195000000,
        location: 'Medellín',
        type: 'Retroexcavadora',
    },
    {
        id: '3',
        image: bulldozerImg,
        title: 'Bulldozer John Deere 850K',
        brand: 'John Deere',
        year: 2018,
        hours: 6800,
        price: 420000000,
        location: 'Barranquilla',
        type: 'Bulldozer',
    },
    {
        id: '4',
        image: sparePartsImg,
        title: 'Kit de Repuestos Tren de Rodaje CAT',
        brand: 'Caterpillar',
        year: 2024,
        hours: 0,
        price: 15500000,
        location: 'Cali',
        type: 'Repuestos',
    },
    {
        id: '5',
        image: excavatorImg,
        title: 'Excavadora Hitachi ZX200-5G',
        brand: 'Hitachi',
        year: 2021,
        hours: 2100,
        price: 445000000,
        location: 'Bucaramanga',
        type: 'Excavadora',
    },
    {
        id: '6',
        image: backhoeImg,
        title: 'Retroexcavadora Case 580N',
        brand: 'Case',
        year: 2022,
        hours: 1800,
        price: 225000000,
        location: 'Cartagena',
        type: 'Retroexcavadora',
    },
];

const Marketplace = () => {
    const [filterOpen, setFilterOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Main Content */}
            <main className="container py-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="font-display text-3xl md:text-4xl font-bold text-secondary mb-2">
                        Marketplace
                    </h1>
                    <p className="text-muted-foreground">
                        Encuentra la maquinaria perfecta para tu proyecto
                    </p>
                </div>

                {/* Mobile Filter Button */}
                <div className="lg:hidden mb-4">
                    <Button
                        variant="outline"
                        onClick={() => setFilterOpen(true)}
                        className="gap-2"
                    >
                        <Filter className="w-4 h-4" />
                        Filtros
                    </Button>
                </div>

                <div className="flex gap-6">
                    {/* Sidebar */}
                    <FilterSidebar isOpen={filterOpen} onClose={() => setFilterOpen(false)} />

                    {/* Listings Grid */}
                    <div className="flex-1 min-w-0">
                        {/* Results Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display text-xl md:text-2xl font-bold text-secondary">
                                Maquinaria Disponible
                            </h2>
                            <span className="text-sm text-muted-foreground">
                                {machineryListings.length} resultados
                            </span>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                            {machineryListings.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="animate-fade-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <MachineryCard {...item} />
                                </div>
                            ))}
                        </div>

                        {/* Load More */}
                        <div className="text-center mt-8">
                            <Button variant="outline" size="lg">
                                Cargar más resultados
                            </Button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
            <WhatsAppFloat />
        </div>
    );
};

export default Marketplace;
