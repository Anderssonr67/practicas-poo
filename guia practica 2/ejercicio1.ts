class Cuenta {

    protected titular: string;
    protected saldo: number;

    constructor(titular: string, saldo: number) {

        if (!titular) {
            throw new Error("El titular no puede estar vacío.");
        }

        if (saldo < 0) {
            throw new Error("El saldo no puede ser negativo.");
        }

        this.titular = titular;
        this.saldo = saldo;
    }

    public mostrarDatos(): string {
        return `Titular: ${this.titular} | Saldo: $${this.saldo}`;
    }
}

class CuentaAhorro extends Cuenta {

    private tasaInteres: number;

    constructor(titular: string, saldo: number, tasaInteres: number) {

        super(titular, saldo);

        if (tasaInteres <= 0) {
            throw new Error("La tasa de interés debe ser mayor que 0.");
        }

        this.tasaInteres = tasaInteres;
    }

    public aplicarInteres(): void {

        const interes = this.saldo * this.tasaInteres;
        this.saldo += interes;

        console.log(`Interés aplicado: $${interes}`);
        console.log(`Nuevo saldo: $${this.saldo}`);
    }
}

try {

    const cuenta = new CuentaAhorro("Ander", 500, 0.10);

    console.log(cuenta.mostrarDatos());

    cuenta.aplicarInteres();

} catch (error) {
    console.error(error);
}
