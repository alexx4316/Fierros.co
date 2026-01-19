import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import MachineryCard from '@/components/MachineryCard';
import excavatorImg from '@/assets/machinery/excavator-cat.jpg';
import backhoeImg from '@/assets/machinery/backhoe-komatsu.jpg';
import bulldozerImg from '@/assets/machinery/bulldozer-deere.jpg';

const FeaturedMachinery = () => {
    const featuredListings = [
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
    ];

    return (
        <section className="py-16 md:py-24">
            <div className="container">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary mb-2">
                            Maquinaria Destacada
                        </h2>
                        <p className="text-muted-foreground">
                            Equipos verificados y listos para trabajar
                        </p>
                    </div>
                    <Link to="/marketplace">
                        <Button variant="outline" className="hidden md:flex">
                            Ver Todas →
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {featuredListings.map((item, index) => (
                        <div
                            key={item.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <MachineryCard {...item} />
                        </div>
                    ))}
                </div>

                <div className="text-center md:hidden">
                    <Link to="/marketplace">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                            Ver Todas →
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedMachinery;
