function submitForm() { 
    const wojewodztwo = document.getElementById('wojewodztwo').value; // wartosc z pola o id wojewodztwo z selecta
    const miejscowosc = document.querySelector('input[name="miejscowosc"]:checked').value; // z radio miejscowosc wybiera ten zaznaczony 
    const opis = document.getElementById('opis').value; // wartosc z pola o id opis z textarea

    const wynik = `
        <p><strong>Województwo:</strong> ${wojewodztwo}</p>
        <p><strong>Rodzaj miejscowości:</strong> ${miejscowosc}</p>
        <p><strong>Opis:</strong> ${opis}</p>
    `; // zbiera całe wyniki

    document.getElementById('wyniki').innerHTML = wynik; // wartosc wynik jest tekstem w html 
    document.getElementById('form').reset(); // resetuje formularz 
}
