class Persona {

    protected nombre: string;
    protected edad: number;

    constructor(nombre: string, edad: number) {

        if (!nombre) {
            throw new Error("El nombre es obligatorio.");
        }

        if (edad <= 0) {
            throw new Error("La edad debe ser mayor que 0.");
        }

        this.nombre = nombre;
        this.edad = edad;
    }
}

class Estudiante extends Persona {

    private carnet: string;

    constructor(nombre: string, edad: number, carnet: string) {

        super(nombre, edad);

        this.carnet = carnet;
    }

    public presentarse(): string {
        return `Soy el estudiante ${this.nombre}, tengo ${this.edad} años y mi carnet es ${this.carnet}.`;
    }
}

class Docente extends Persona {

    private especialidad: string;

    constructor(nombre: string, edad: number, especialidad: string) {

        super(nombre, edad);

        this.especialidad = especialidad;
    }

    public presentarse(): string {
        return `Soy el docente ${this.nombre}, tengo ${this.edad} años y mi especialidad es ${this.especialidad}.`;
    }
}

try {

    const estudiante = new Estudiante("Carlos", 20, "ES1234");
    const docente = new Docente("Maria", 40, "Programación");

    console.log(estudiante.presentarse());
    console.log(docente.presentarse());

} catch (error) {
    console.error(error);
}
