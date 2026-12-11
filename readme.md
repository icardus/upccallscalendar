# Calendari de Convocatòries de Recerca — UPC Talent Hub

Calendari cronològic interactiu en format web que mostra les dates estimades de **sol·licitud**, **resolució** i **incorporació** dels programes de recerca predoctoral i postdoctoral a la **Universitat Politècnica de Catalunya (UPC)**.

L'aplicació obté i processa dinàmicament les dades de planificació des d'un fitxer CSV publicat a Google Sheets. Funciona íntegrament a la banda del client (client-side), sense necessitat de servidor backend ni infraestructura de base de dades.

## Descripció general i funcionalitats principals

* **Visualització cronològica plurianual:** Mostra la planificació de les convocatòries des de **novembre de 2025 fins a desembre de 2027**, mitjançant indicadors codificats per colors per a les fases de Sol·licitud, Resolució i Incorporació.
* **Integració dinàmica amb Google Sheets:** Obté i analitza les dades actualitzades directament des d'un punt final CSV publicat a Google Sheets mitjançant l'API `Fetch`.
* **Filtratge multicriteri i cerca:**
  * **Etapa de la carrera investigadora:** Filtra les convocatòries segons el marc europeu d'etapes (`Totes`, `R1`, `R2`, `R3`, `R4`).
  * **Àmbit geogràfic i categoria:** Permet filtrar per procedència del finançament o mecanisme d'avaluació (`ESP`, `CAT`, `UPC`, `EU`, `Avaluació interna / Protocol`, `Altres`).
  * **Cerca per paraula clau:** Filtratge instantani de text sobre els títols de les convocatòries.
* **Columnes fixes (Sticky Layout):** Manté fixes les columnes `STAGE`, `REGION` i `RESEARCH CALLS` durant el desplaçament horitzontal per facilitar la lectura al llarg de tot el cronograma.
* **Disseny adaptatiu:** Desenvolupat amb Bootstrap 5.3 i variables CSS personalitzades per garantir una visualització correcta en ordinadors d'escriptori i tauletes.

## Estructura del projecte

```
├── index.html          # Document HTML principal, panell de control i estructura de la taula
├── styles.css          # Estils, variables CSS i regles de posicionament fix
├── script.js           # Obtenció i processament del CSV, renderització del DOM i lògica de filtres
└── assets/
    └── img/
        ├── favicon.png
        └── UPC logo_transparent.png
```

## Desenvolupament local

Atès que l'aplicació utilitza tecnologies web estàndard i peticions `fetch` des del navegador, cal servir els fitxers mitjançant un servidor HTTP local per evitar restriccions CORS.

### Requisits previs

* Un navegador web modern (Chrome, Firefox, Edge o Safari).
* Un servidor local de fitxers estàtics (per exemple, l'extensió Live Server de VS Code, `http.server` de Python o `serve` de Node.js).

### Instruccions d'instal·lació

1. Cloneu o descarregueu el repositori al vostre equip local.
2. Obriu un terminal al directori arrel del projecte i inicieu un servidor local. Per exemple, amb Python:
   ```bash
   python -m http.server 8000
   ```
3. Accediu a `http://localhost:8000` des del navegador.

## Configuració de la font de dades

Les dades del calendari estan desacoblades del codi font i es gestionen externament mitjançant **Google Sheets**:

1. Gestioneu les dates i convocatòries al full de càlcul de Google Sheets designat.
2. Publiqueu el full al web en format CSV (`Fitxer > Comparteix > Publica al web > Valors separats per comes (.csv)`).
3. Assegureu-vos que l'URL del punt final CSV configurat a `script.js` apunti a l'enllaç publicat. Qualsevol actualització publicada al full de càlcul es reflectirà automàticament a l'aplicació en recarregar la pàgina.

## Dependències i tecnologies

* **HTML5 i CSS3:** Marcatge semàntic, propietats personalitzades CSS i posicionament fix de columnes.
* **JavaScript (ES6+):** Obtenció asíncrona de dades i processament de CSV a la banda del client.
* **Bootstrap 5.3:** Sistema de graella adaptativa i controls de formulari (carregat via CDN).
* **Bootstrap Icons 1.11:** Iconografia mínima d'interfície (carregada via CDN).

## Referència

* [UPC Talent Hub](https://talenthub.upc.edu)