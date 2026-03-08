class Dispositivo {

    protected marca: string;
    protected modelo: string;
    protected bateria: number;

    constructor(marca: string, modelo: string, bateria: number) {

        if (!marca || !modelo)
            throw new Error("La marca y el modelo son obligatorios.");

        if (bateria < 0 || bateria > 100)
            throw new Error("La bateria debe estar entre 0 y 100.");

        this.marca = marca;
        this.modelo = modelo;
        this.bateria = bateria;
    }

    public estadoBateria(): string {

        if (this.bateria > 80)
            return "Bateria alta";

        if (this.bateria > 30)
            return "Bateria media";

        return "Bateria baja";
    }
}

class Telefono extends Dispositivo {

    private numero: string;

    constructor(marca: string, modelo: string, bateria: number, numero: string) {
        super(marca, modelo, bateria);
        this.numero = numero;
    }

    public llamar(): string {
        return `Llamando desde ${this.numero}`;
    }
}
