import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EquipmentManager from '@/components/dashboard/EquipmentManager';
import { useToast } from '@/hooks/use-toast';

const Dashboard = () => {
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleLogout = () => {
        toast({
            title: "Sesión cerrada",
            description: "Has cerrado sesión correctamente",
        });
        setTimeout(() => {
            navigate('/');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container py-8">
                {/* Dashboard Header */}
                <div className="bg-card border border-border rounded-xl p-6 mb-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                                <UserIcon className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                                <h1 className="font-display text-2xl md:text-3xl font-bold text-secondary mb-1">
                                    Mi Dashboard
                                </h1>
                                <p className="text-muted-foreground">
                                    Bienvenido de nuevo, Juan Pérez
                                </p>
                            </div>
                        </div>
                        <Button variant="outline" onClick={handleLogout} className="gap-2">
                            <LogOut className="w-4 h-4" />
                            Cerrar Sesión
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-card border border-border rounded-xl p-6">
                        <div className="text-sm text-muted-foreground mb-2">Anuncios Activos</div>
                        <div className="font-display text-3xl font-bold text-secondary">2</div>
                    </div>
                    <div className="bg-card border border-border rounded-xl p-6">
                        <div className="text-sm text-muted-foreground mb-2">Vistas Totales</div>
                        <div className="font-display text-3xl font-bold text-secondary">1,247</div>
                    </div>
                    <div className="bg-card border border-border rounded-xl p-6">
                        <div className="text-sm text-muted-foreground mb-2">Contactos Recibidos</div>
                        <div className="font-display text-3xl font-bold text-secondary">38</div>
                    </div>
                </div>

                {/* Equipment Manager */}
                <EquipmentManager />
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;
