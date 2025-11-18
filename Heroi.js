class Heroi {
   
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo.toLowerCase(); 
    }


    atacar() {
        let ataque = "";

        
        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                
                ataque = "um ataque desconhecido";
        }

      
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
        return `O ${this.tipo} atacou usando ${ataque}`; 
    }
}


const heroiMago = new Heroi("Gandalf", 1000, "Mago");

console.log("--- Mago ---");
heroiMago.atacar();

const heroiGuerreiro = new Heroi("Aragorn", 35, "Guerreiro");
console.log("--- Guerreiro ---");
heroiGuerreiro.atacar();

const heroiMonge = new Heroi("Li-Shin", 28, "Monge");
console.log("--- Monge ---");
heroiMonge.atacar();

const heroiNinja = new Heroi("Hanzo", 22, "Ninja");
console.log("--- Ninja ---");
heroiNinja.atacar();
