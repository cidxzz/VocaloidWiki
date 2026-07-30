fetch("dados/musicas.json")
.then(res => res.json())
.then(dados => {

    let parametros = new URLSearchParams(window.location.search);
    let id = parametros.get("id");

    let musica = dados[id];

    document.getElementById("titulo").textContent = musica.nomeJP;
    document.getElementById("nomejp").textContent = musica.nomeJP;
    document.getElementById("nomeen").textContent = musica.nomeEN;
    document.getElementById("produtor").textContent = musica.produtor;
    document.getElementById("vocaloid").textContent = musica.vocaloid;
    document.getElementById("ano").textContent = musica.ano;
    document.getElementById("idioma").textContent = musica.idioma;

    let linkVideo = document.getElementById("video");
    linkVideo.textContent = "Youtube";
    linkVideo.href = musica.video;

    document.getElementById("imagem").src = musica.imagem;

});