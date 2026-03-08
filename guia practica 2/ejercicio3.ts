class Producto {

    protected nombre: string;
    protected precioBase: number;

    constructor(nombre: string, precioBase: number) {

        if (!nombre) {
            throw new Error("El nombre del producto es obligatorio.");
        }

        if (precioBase <= 0) {
            throw new Error("El precio base debe ser mayor que 0.");
        }

        this.nombre = nombre;
        this.precioBase = precioBase;
    }
}

class ProductoFisico extends Producto {

    private pesoKG: number;

    constructor(nombre: string, precioBase: number, pesoKG: number) {

        super(nombre, precioBase);

        this.pesoKG = pesoKG;
    }

    public precioFinal(): number {

        return this.precioBase + (this.pesoKG * 2);
    }
}

class ProductoDigital extends Producto {

    private plataforma: string;

    constructor(nombre: string, precioBase: number, plataforma: string) {

        super(nombre, precioBase);

        this.plataforma = plataforma;
    }

    public precioFinal(): number {

        return this.precioBase;
    }
}

try {

    const producto = new ProductoFisico("Laptop", 800, 3);

    console.log(`Precio final del producto: $${producto.precioFinal()}`);

} catch (error) {
    console.error(error);
}
