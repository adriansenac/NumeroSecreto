let numsec = gerarNumeroSecreto();
console.log(numsec);
let tentativas = 0;

function gerarNumeroSecreto() {
    return Math.floor(Math.random()*10) + 1;
}

function jogo() {
      const input = document.getElementById("palpite");
      const palpite = parseInt(input.value);
      console.log(palpite);

     tentativas++;

    if(palpite == numsec) {
        document.getElementById("resposta").innerText = `Boaaaa, você acertou com ${tentativas} tentativas`;
        numsec = gerarNumeroSecreto();
        tentativas = 0;
        document.getElementById("foto").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6JtDWh77ehXOJa9MS3vGukjkhW756NUkLXA&s"
    } else {
        document.getElementById("resposta").innerText = "Não foi dessa vez";
        document.getElementById("foto").src = "https://i1.sndcdn.com/artworks-000133255147-3vc43e-t240x240.jpg"
    }

      input.value = "";
      input.focus();      
}

