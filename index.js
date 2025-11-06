class Heroi {
  constructor(nome, idade, tipo) {
    this.nomeHeroi = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    switch (this.tipo) {
      case "guerreiro":
        ataque = "espada";
        break;
      case "mago":
        ataque = "magia";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "ataque desconhecido";
    }

    console.log(`O ${this.tipo} ${this.nomeHeroi}: atacou usando ${ataque}`);
  }
}


const heroi1 = new Heroi("Caspian", 20, "guerreiro");
const heroi2 = new Heroi("Salazar", 45, "mago");
const heroi3 = new Heroi("Mogi", 32, "monge");
const heroi4 = new Heroi("Jin", 29, "ninja");


heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();
