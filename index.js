function calcularRank(vitorias, derrotas) {
    let saldo = vitorias - derrotas;
    let rank = "";

    switch(true) {
        case saldo < 10:
            rank = "Ferro";
            break;

        case saldo >= 11 && saldo <= 20:
            rank = "Ferro";
            break;
            
        case saldo >= 21 && saldo <= 50:
            rank = "Ferro";
            break;
            
        case saldo >= 51 && saldo <= 80:
            rank = "Ferro";
            break;
            
       case saldo >= 81 && saldo <= 90:
            rank = "Ferro";
            break;
            
        case saldo >= 91 && saldo <= 100:
            rank = "Ferro";
            break;
        default:
            rank = "Imortal";
    }

    return {saldo, rank};
}

const vitorias = 121;
const derrotas = 20;

const resultado = calcularRank(vitorias, derrotas);

console.log(`O Herói tem o saldo de ${resultado.saldo} e está no rank ${resultado.rank}`);