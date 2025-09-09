document.getElementById('submitBtn').addEventListener('click', submitForm);

function submitForm() {
    const miejscowoscRegion = document.getElementById('miejscowoscRegion').value; // wartosc z pola o id wojewodztwo z selecta
    const wojewodztwo = document.getElementById('wojewodztwo').value; // wartosc z pola o id wojewodztwo z selecta
    const miejscowoscRadio = document.querySelector('input[name="miejscowosc"]:checked'); // z radio miejscowosc wybiera ten zaznaczony 
    const miejscowosc = miejscowoscRadio ? miejscowoscRadio.value : "Nie wybrano"; // jesli jest wybrany, to który, jesli nie to Nie wybrano 
    const opis = document.getElementById('opis').value; // wartosc z pola o id opis z textarea

    const wynik = `
        <p><strong>Miejscowość/region:</strong> ${miejscowoscRegion}</p>
        <p><strong>Województwo:</strong> ${wojewodztwo}</p>
        <p><strong>Rodzaj miejscowości:</strong> ${miejscowosc}</p>
        <p><strong>Opis:</strong> ${opis}</p>
    `;

    document.getElementById('wyniki').innerHTML = wynik; // wartosc wynik jest tekstem w html 
    document.getElementById('form').reset(); // resetuje formularz 
}
