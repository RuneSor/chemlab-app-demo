# Kjemilab – demo

Plukk grunnstoffer fra periodesystemet, sett dem sammen på arbeidsbenken og se hva du har laget.
Kjemilab er en web-app (PWA) for mobil og vanlig skjerm, laget i ren HTML, CSS og JavaScript uten rammeverk.

**▶ Åpne appen: [runesor.github.io/chemlab-app-demo](https://runesor.github.io/chemlab-app-demo/)**

## Skjermbilder

<table>
  <tr>
    <td align="center" valign="top">
      <img src="screenshots/iphone.png" width="220" alt="Kjemilab på iPhone: periodesystemet øverst og arbeidsbenken med C₂H₆O nederst"><br>
      <sub>iPhone: periodesystem og arbeidsbenk</sub>
    </td>
    <td align="center" valign="top">
      <img src="screenshots/iphone-detaljer.png" width="220" alt="Kjemilab på iPhone: detaljer om karbon"><br>
      <sub>iPhone: detaljer om et grunnstoff</sub>
    </td>
  </tr>
</table>

<img src="screenshots/laptop.png" width="720" alt="Kjemilab på laptop: hele periodesystemet med arbeidsbenken til høyre"><br>
<sub>Laptop: hele periodesystemet med arbeidsbenken ved siden av</sub>

## Hva du kan gjøre
- **Trykk på et grunnstoff** for å legge det på arbeidsbenken. Tallet i hjørnet viser hvor mange du har lagt på.
- **Juster antallet** med − og + på benken. Formelen skrives i Hill-rekkefølge (C₂H₆O), sammen med antall atomer
  og molmasse.
- **Se detaljer** om et grunnstoff: atomnummer, masse, fase, elektronkonfigurasjon og en kort beskrivelse.
  Trykk på symbolet i benken, eller høyreklikk i tabellen på en datamaskin.
- **Bytt språk** mellom norsk og engelsk med flagget øverst til høyre.
- Benken og språkvalget huskes i nettleseren til neste gang.

## Installere på iPhone
Åpne lenken i Safari, trykk **Del** og velg **Legg til på Hjem-skjerm**. Appen startes da i fullskjerm som en vanlig
app, og virker uten nett etter første besøk.

## Status
Dette er en tidlig versjon. Neste steg er norske navn og tekster for alle grunnstoffer, en bedre tabell på smal
skjerm og oppslag mot [PubChem](https://pubchem.ncbi.nlm.nih.gov/), så du kan se hva forbindelsen du har satt
sammen heter, og hvordan den ser ut. «Slå opp»-knappen er derfor ikke aktiv ennå.

## Kilder og lisens
- Grunnstoffdataene (`data/elements.json`) er fra [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON)
  av Bowserinator, med sammendrag fra Wikipedia. De er lisensiert under
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), og det gjelder også versjonen her.

## Om dette repoet
Repoet inneholder bare den publiserte appen, README og skjermbildene. Appen utvikles i et eget repo, og filene her
oppdateres automatisk ved hver publisering. Endringer i app-filene bør derfor ikke gjøres her.
Skjermbildene lages med `tools/screenshots.mjs` (se kommentaren øverst i filen).
