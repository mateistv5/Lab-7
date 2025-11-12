const buton = document.getElementById("buton");
const nume = document.getElementById("nume");
const descriere = document.getElementById("descriere");
const poza = document.getElementById("poza");
const educatie = document.getElementById("educatie");
const pasiuni = document.getElementById("pasiuni");

buton.addEventListener("click", function () {
	nume.textContent = "Inginer Stavarache Matei";
	descriere.textContent = "DevOps Engineer";
	educatie.innerHTML = "<h2>Realizari</h2><p>Absolvent ETTI</p>";
	pasiuni.innerHTML = "<h2>Experiente</h2><p>Concursuri relevante</p>";
	
	poza.src = "images/poza2.jpg";
	poza.alt = "poza 2";
	poza.style.opacity = "1";
	poza.style.border = "5px solid black";
	
	pagina.style.backgroundColor = "orange";
	pagina.style.fontFamily = "Arial, Helvetica, sans-serif";
	
});

const anNastere = document.getElementById("anNastere");
const anCurent = new Date().getFullYear();
const varsta = anCurent - parseInt(anNastere.textContent);

anNastere.onmouseover = function () {
	anNastere.textContent = varsta + "ani";
}

anNastere.onmouseout = function () {
	anNastere.textContent = anCurent - varsta;
}