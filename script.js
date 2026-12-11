console.log('Hello world')


/*Tout les variables */
let nombre = 0;
let affiche = document.getElementById('affiche');
let valeurActu = document.getElementById('valeurActu');
let ajouter = document.getElementById('ajouter');
let reduire = document.getElementById('reduire');
let initiale = document.getElementById('initiale');



/*Incrementation de valeur*/
ajouter.addEventListener('click', () => {
    nombre = nombre + 1;
    affiche.textContent = nombre;
    valeurActu.textContent = nombre;
});


/*Décrementation de valeur*/
reduire.addEventListener('click', () => {
    nombre = nombre - 1;
    affiche.textContent = nombre;
    valeurActu.textContent = nombre;
});


/*Initialisation de valeur */
initiale.addEventListener('click', () => {
    nombre = 0;
    affiche.textContent = nombre ;
    valeurActu.textContent = nombre;
})



/*Test de connctivité à l'internet */

let alerte = document.getElementById('alerte');
let title = document.getElementById('title');
let annonce =document.getElementById('annonce');
let none = document.getElementById('none');

if(navigator.onLine){
    console.log('connecte');
    title.textContent = 'Succée';
    title.style.color = 'green';
    annonce.textContent = 'Votre navigateur est connecté sur internet';
    none.style.color = 'green';

}
else{
    console.log('disconncte');
    alerte.classList.add('show');
}


none.addEventListener('click', () => {
    alerte.style.display = 'none';
    console.log('DISPLAY = none')
})