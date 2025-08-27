class TelefoneCelular {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
    getDDD() { return this.ddd; }
    getNumero() { return this.numero; }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }
    getEstado() { return this.estado; }
    getCidade() { return this.cidade; }
    getRua() { return this.rua; }
    getNumero() { return this.numero; }
}

class Cliente {
    constructor(nome, telefoneCel, email, endereco) {
        this.nome = nome;
        this.telefoneCel = telefoneCel;
        this.email = email;
        this.endereco = endereco;
    }

    getInfo() {
        return `
-----------------------
Informações do Cliente:
Nome: ${this.nome}
Email: ${this.email}
-----------------------
Telefone:
DDD: ${this.telefoneCel.getDDD()}
Número: ${this.telefoneCel.getNumero()}
-----------------------
Endereço:
Rua: ${this.endereco.getRua()}
Número: ${this.endereco.getNumero()}
Cidade: ${this.endereco.getCidade()}
Estado: ${this.endereco.getEstado()}
-----------------------
`;
    }
}

const ordenarClientesPorNome = (clientes) => {
    return clientes.slice().sort((a, b) =>
        a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
    );
};

const main = () => {
    const clientes = [];

    clientes.push(new Cliente(
        "Vinicius Konishi Gregório",
        new TelefoneCelular("12", "991454087"),
        "vinicius.konishi.gregorio@gmail.com",
        new Endereco("SP", "Caçapava", "Rua das Cássias", 170)
    ));

    clientes.push(new Cliente(
        "Ana Maria Braga",
        new TelefoneCelular("11", "988877766"),
        "anaMariaBraga@gmail.com",
        new Endereco("SP", "São Paulo", "Av. Paulista", 134)
    ));

    clientes.push(new Cliente(
        "Álvaro Lacerda Costa",
        new TelefoneCelular("21", "977665544"),
        "alvaroLaCosta@gmail.com",
        new Endereco("RJ", "Rio de Janeiro", "Rua do Ouvidor", 2457)
    ));

    clientes.push(new Cliente(
        "Ábner Henrique Santos",
        new TelefoneCelular("31", "966554433"),
        "AHSantos@gmail.com",
        new Endereco("MG", "Belo Horizonte", "Av. Afonso Pena", 3465)
    ));

    console.log("=== Lista original ===");
    clientes.forEach(c => console.log(c.getInfo()));

    const ordenados = ordenarClientesPorNome(clientes);

    console.log("\n=== Lista ordenada ===");
    ordenados.forEach(c => console.log(c.getInfo()));

};

main();
