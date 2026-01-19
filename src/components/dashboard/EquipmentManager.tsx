import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import excavatorImg from '@/assets/machinery/excavator-cat.jpg';
import backhoeImg from '@/assets/machinery/backhoe-komatsu.jpg';
import bulldozerImg from '@/assets/machinery/bulldozer-deere.jpg';

interface Equipment {
    id: string;
    image: string;
    title: string;
    brand: string;
    year: number;
    hours: number;
    price: number;
    location: string;
    type: string;
    status: 'active' | 'pending' | 'sold';
}

const EquipmentManager = () => {
    const { toast } = useToast();
    const [equipment, setEquipment] = useState<Equipment[]>([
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
            status: 'active',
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
            status: 'active',
        },
    ]);

    const handleDelete = (id: string) => {
        setEquipment(equipment.filter((item) => item.id !== id));
        toast({
            title: "Anuncio eliminado",
            description: "El anuncio ha sido eliminado correctamente",
        });
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            active: 'bg-green-100 text-green-800 border-green-200',
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            sold: 'bg-gray-100 text-gray-800 border-gray-200',
        };

        const labels = {
            active: 'Activo',
            pending: 'Pendiente',
            sold: 'Vendido',
        };

        return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status as keyof typeof styles]}`}>
                {labels[status as keyof typeof labels]}
            </span>
        );
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="font-display text-2xl font-bold text-secondary mb-1">
                        Mis Anuncios
                    </h2>
                    <p className="text-muted-foreground">
                        Administra tus equipos publicados
                    </p>
                </div>
                <Button variant="cta" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nuevo Anuncio
                </Button>
            </div>

            {equipment.length === 0 ? (
                <div className="text-center py-12 bg-muted/30 rounded-xl border-2 border-dashed border-border">
                    <div className="max-w-sm mx-auto">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Plus className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-secondary mb-2">
                            No tienes anuncios
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            Comienza publicando tu primer equipo
                        </p>
                        <Button variant="cta" className="gap-2">
                            <Plus className="w-4 h-4" />
                            Publicar Anuncio
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    {equipment.map((item) => (
                        <div
                            key={item.id}
                            className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow"
                        >
                            <div className="flex gap-4">
                                {/* Image */}
                                <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-4 mb-2">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-display font-bold text-lg text-secondary mb-1 truncate">
                                                {item.title}
                                            </h3>
                                            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                                                <span>{item.brand}</span>
                                                <span>•</span>
                                                <span>{item.year}</span>
                                                <span>•</span>
                                                <span>{item.hours.toLocaleString()} hrs</span>
                                                <span>•</span>
                                                <span>{item.location}</span>
                                            </div>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                    <MoreVertical className="w-4 h-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Eye className="w-4 h-4 mr-2" />
                                                    Ver Anuncio
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Edit className="w-4 h-4 mr-2" />
                                                    Editar
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive"
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className="w-4 h-4 mr-2" />
                                                    Eliminar
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>

                                    <div className="flex items-center justify-between mt-4">
                                        <div className="font-display text-2xl font-bold text-primary">
                                            {formatPrice(item.price)}
                                        </div>
                                        {getStatusBadge(item.status)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default EquipmentManager;
