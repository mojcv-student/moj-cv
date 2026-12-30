# mojcv+

Jednostavan alat za izradu životopisa za studente i osobe koje traže prvi posao.

## Pregled

1. Otvori `index.html` dvoklikom u pregledniku.
2. Upiši podatke lijevo i gledaj pregled životopisa desno.
3. Odaberi Klasični, Moderni ili Minimalni predložak.
4. Klikni **Preuzmi životopis kao PDF**.
5. U prozoru za ispis odaberi **Save as PDF / Spremi kao PDF**.

Podaci se spremaju u `localStorage` preglednika i ne šalju se na poslužitelj.

## Dodane mogućnosti

- više unosa za obrazovanje i iskustvo
- razine jezika A1–C2
- LinkedIn u kontaktima na vrhu životopisa
- gumb za ispunjavanje oglednog primjera
- gumb za brisanje svih lokalno spremljenih podataka
- pripremljena premium ponuda za buduće povezivanje plaćanja

## Objavljivanje

Najjednostavnije je objaviti cijelu mapu `cv-starter` na Netlify Dropu ili na GitHub Pagesu. Nisu potrebni baza podataka, registracija ni poslužitelj.

Premium gumb je trenutno informativan. Za stvarnu naplatu treba povezati Stripe Payment Link ili PayPal račun; kartični podaci ne smiju se obrađivati izravno u ovoj statičnoj stranici.

## Napomena

PDF se dobiva kroz ugrađenu funkciju ispisa preglednika, pa će korisnik moći odabrati mapu i naziv datoteke na svom računalu.
