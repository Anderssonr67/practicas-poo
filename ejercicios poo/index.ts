class Contenido {

    protected titulo: string;
    protected genero: string;
    protected duracion: number;

    constructor(titulo: string, genero: string, duracion: number) {

        if (!titulo) throw new Error("El titulo no puede estar vacio.");
        if (duracion <= 0) throw new Error("La duracion debe ser mayor a 0.");

        this.titulo = titulo;
        this.genero = genero;
        this.duracion = duracion;
    }

    public mostrarDetalles(): string {
        return `Titulo: ${this.titulo} | Genero: ${this.genero} | Duracion: ${this.duracion}`;
    }
}

class Pelicula extends Contenido {

    private director: string;

    constructor(titulo: string, genero: string, duracion: number, director: string) {

        super(titulo, genero, duracion);

        if (!director) throw new Error("El director es obligatorio.");

        this.director = director;
    }

    override mostrarDetalles(): string {
        return `${super.mostrarDetalles()} | Director: ${this.director} | Tipo: Largometraje`;
    }
}

class Serie extends Contenido {

    private totalEpisodios: number;

    constructor(titulo: string, genero: string, duracion: number, totalEpisodios: number) {

        super(titulo, genero, duracion);

        if (totalEpisodios < 1) throw new Error("La serie debe tener al menos 1 episodio.");

        this.totalEpisodios = totalEpisodios;
    }

    public tiempoTotal(): number {
        return this.totalEpisodios * this.duracion;
    }

    override mostrarDetalles(): string {
        return `${super.mostrarDetalles()} | Episodios: ${this.totalEpisodios} | Tiempo total: ${this.tiempoTotal()}`;
    }
}
