export const dutchProjects = {
  "ejh-photography": {
    category: "Fotografieportfolio en webshop voor prints",
    captions: [
      "Fotografieportfolio",
      "Webshop voor fotoprints",
      "Engelstalige homepage",
    ],
    description:
      "Met een team van vier bouwden we een tweetalige website voor onze opdrachtgever EJH Photography. De fotograaf wilde zijn werk laten zien en fine art prints verkopen in het Nederlands en Engels. Hij wilde zijn foto’s, voorraad en bestellingen op één plek beheren.",
    role: "Ik bouwde de winkelwagen en het afrekenproces, inclusief het adresformulier en de koppeling met de Orders API van PayPal. Ook bouwde ik de openbare fotogalerij en de functies waarmee de fotograaf foto’s kan ordenen en bijschriften in beide talen kan schrijven. Ik nam extra werk over en bouwde in totaal ongeveer de helft van het CMS.",
    checkout: {
      example:
        "In de winkelwagen kiest de klant het aantal prints. Bij het afrekenen berekent mijn code de verzendkosten op basis van het printformaat en het bezorgadres. Voor een print van € 37,50 in een koker kost verzending naar Nederland bijvoorbeeld € 7,95. Het totaal komt dan op € 45,45 inclusief btw.",
      payment:
        "De webshop slaat de bestelling op in afwachting van betaling en stuurt de klant door naar PayPal. Daar kan de klant betalen met een PayPal-account of betaalkaart. Na goedkeuring int de webshop de betaling. Op de server controleer ik of het bedrag overeenkomt met het totaal van de bestelling. Pas als het bedrag klopt, krijgt de bestelling de status ‘betaald’.",
    },
    orderEmails:
      "Ik automatiseerde twee e-mails in de taal die de klant kiest. Zodra de betaling is bevestigd, ontvangt de klant een betaalbewijs met het bestelnummer. Wanneer de fotograaf de bestelling als verzonden markeert en de PostNL-code invoert, mailt de webshop de klant automatisch een track-en-tracelink.",
    database: {
      challenge:
        "Dit was de eerste keer dat ik een webshop met PayPal bouwde. Het lastigste vond ik bepalen welke gegevens in welke tabel hoorden en hoe ik de tabellen aan elkaar moest koppelen. Eén bestelling kan meerdere prints bevatten en dezelfde print kan in verschillende bestellingen voorkomen.",
      solution:
        "Ik koppelde elke print via een bestelregel aan de bestelling. Op die regel bewaar ik de titel en de prijs op het moment van afrekenen. Als de fotograaf later een prijs in het CMS wijzigt, blijft bij eerdere bestellingen zichtbaar wat de klant heeft betaald.",
    },
    highlights: [
      "Bezoekers kunnen de galerij op categorie filteren en een foto vergroten.",
      "Ik testte de verzendkosten voor vier landen met verschillende printformaten. Zodra één print groter is dan A4, gaat de hele bestelling in een koker in plaats van een envelop.",
    ],
    credit: "Fotografie © EJH Photography",
  },
  "utrechts-archief": {
    category: "Interactieve tentoonstelling · Ontmoet de Oudegracht",
    captions: [
      "De Vismarkt met de film, de kaart en een kijkvraag voor kinderen",
      "De tijdlijn bij de Maartensbrug",
      "De bezoekersapp op laptop, tablet en telefoon",
      "Nederlandse en Engelse teksten over de Vismarkt bewerken in het CMS",
      "Het precieze moment kiezen waarop een plek in de film verschijnt",
    ],
    description:
      "Voor de tentoonstelling Ontmoet de Oudegracht vroeg Het Utrechts Archief studenten om gezinnen via een aanraakscherm door Utrecht te laten varen. In mijn prototype tikken bezoekers op een brug op de kaart. De film springt dan naar die plek op de gracht.",
    highlights: [
      "Terwijl de film speelt, volgt een boot de route op de kaart. Bij elke halte verschijnen archiefbeelden en een kijkvraag voor kinderen.",
      "Bezoekers kunnen wisselen tussen Nederlands en Engels en de tijdlijn met het toetsenbord bedienen.",
      "In het CMS kunnen medewerkers de film pauzeren om een moment te kiezen, de markering op de kaart verslepen en eerdere versies terugzetten.",
    ],
    role: "Ik was de enige ontwikkelaar bij deze groepsopdracht op het Grafisch Lyceum Utrecht. Ik bouwde de bezoekersapp, het CMS in PHP en de MySQL-database. De afspeeltijd van de film bepaalt waar de boot op de Leaflet-kaart ligt. Zo blijven de route en het verhaal gelijklopen, ook als bezoekers vooruit- of terugspoelen.",
    credit:
      "Beelden uit de demo · Archiefbeelden van Het Utrechts Archief · Kaart © OpenStreetMap-bijdragers",
  },
  Kiosk: {
    category: "Zelfbedieningskiosk",
    captions: [
      "Menu en winkelwagen",
      "Taalkeuze",
      "Geanimeerd welkomstscherm",
      "Productinformatie",
      "Betaalopties",
      "Bestelbevestiging",
      "Bon",
    ],
    description:
      "Met deze bestelzuil kunnen bezoekers een taal kiezen, het menu per categorie bekijken, aantallen aanpassen en na het afrekenen hun bestelnummer zien.",
    highlights: [
      "Het welkomstscherm biedt vijf talen.",
      "De winkelwagen werkt prijzen en aantallen direct bij.",
      "De notatie van eurobedragen past zich aan de gekozen taal aan.",
    ],
    role: "Ik bouwde de front-end, maakte de welkomstanimatie in After Effects en ontwierp de databasestructuur. Ook hielp ik bij de koppeling met onze PHP-API.",
  },
  annexbios: {
    category: "Bioscoopwebsite",
    date: "Januari 2025",
    captions: ["Bioscoop zoeken en tickets vinden"],
    description:
      "Een bioscoopwebsite met een beheersysteem voor meerdere vestigingen. Het hoofdkantoor deelt filminformatie en aanvangstijden. Bezoekers zoeken een bioscoop, bekijken voorstellingen en boeken tickets.",
    highlights: [
      "Bezoekers kunnen films en aanvangstijden filteren.",
      "Het hoofdkantoor koppelt films en voorstellingen aan de juiste vestigingen.",
      "Nieuwe vestigingen krijgen automatisch eigen inloggegevens bij de koppeling met de API.",
    ],
    role: "Ik bouwde de responsieve front-end en koppelde die aan de back-end van ons team. Ook maakte ik de functie die automatisch wachtwoorden voor nieuwe vestigingen genereert.",
  },
};
