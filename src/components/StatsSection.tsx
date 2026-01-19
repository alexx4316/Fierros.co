const StatsSection = () => {
    const stats = [
        { value: '+2,500', label: 'Anuncios Verificados' },
        { value: '+12,000', label: 'Compradores al Mes' },
        { value: '100%', label: 'Especializados en Maquinaria' },
    ];

    return (
        <section className="py-12 bg-secondary">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm md:text-base text-primary-foreground/80 font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
