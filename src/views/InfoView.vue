/*Denna fil innehåller vyn för information om min erfarenhet av Vue*/
<template>
  <main class="info">
    <article>
      <h1>Min erfarenhet av Vue</h1>
      <p>
        Detta var den första gången som jag använde ramverket Vue. Även om jag inte använt just
        detta ramverk tidigare, har jag använt andra liknande ramverk som exempelvis Vite som
        fungerar på ett liknande sätt. Därmed var flera aspekter bekanta, exempelvis hur ramverket
        implementeras i ett projekt och hur jag startar en lokal utvecklingsserver.<br>
        <br>
        Jag skapade projektet med npm create vue@latest och valde de lämpliga inställningarna vid
        installationen. Detta var en process som var väldigt lik ramverket Vite, med skillnaden att
        jag inte hade riktigt lika bra koll på vad jag skulle välja i det inledande formuläret. I
        formuläret valde jag att Vue Router skulle användas och startade sedan serven med npm run dev.<br>
        <br>
        I laborationen delade jag upp webbplatsen i tre olika vyer för att kunna prova på Vues
        funktionalitet när det kommer till routing. Sedan använde jag mig av Fetch API för att
        hämta, lägga till och ta bort böcker från webbapplikationen via webbtjänsten från laboration
        2.2.<br>
        <br>
        Med Vues v-model kunde jag koppla formulärfälten till värdena i formuläret. När formuläret
        sedan skickades använde jag ett event för att lämna över uppgifterna till bokvyn där
        API-anropet genomförs.<br>
        <br>
        Det som var utmanande med Vue till en början var att förstå själva routingen mellan olika
        undersidor i webbapplikationen. Exempelvis behövde jag använde mig av <code>&lt;RouterView/&gt;</code> i filen
        App.vue för att visa rätt vy när jag öppnade en adress. När jag fått routingen till att
        fungera gick det smidigt att bygga vidare webbapplikationen.<br>
        <br>
        Det som jag anser var bäst med detta ramverk var att man kunde skriva HTML-kod och CSS-kod
        i samma fil. Detta gjorde att färre filer behövdes och att koden därmed blir mer optimerad.
        Genom detta blev utvecklingen smidig.
      </p>
    </article>
  </main>
</template>

<style scoped>
.info {
  box-sizing: border-box;
  min-height: calc(100dvh - 4.5rem);
  padding: clamp(2rem, 6vw, 5rem) clamp(1.25rem, 5vw, 3rem);
  background: linear-gradient(160deg, #44252b, #211a19 55%);
  color: #f5ebdc;
}

article {
  max-width: 44rem;
  margin-inline: auto;
}

h1 {
  margin: 0 0 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #8e6e4d;
  font-family: Georgia, serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: normal;
  line-height: 1.15;
}

p {
  margin: 0;
  color: #ddcfc0;
  font-size: 1.05rem;
  line-height: 1.75;
}

code {
  color: #f4d19b;
  overflow-wrap: anywhere;
}
</style>

<style scoped>
.info {
  box-sizing: border-box;
  min-height: calc(100dvh - 4.5rem);
  margin: 0;
  padding: clamp(2rem, 6vw, 5rem) clamp(1.25rem, 5vw, 3rem);
  background: linear-gradient(160deg, #44252b, #211a19 55%);
  color: #f5ebdc;
}

.info > h1,
.info > p {
  max-width: 44rem;
  margin-inline: auto;
}

.info > h1 {
  margin-block: 0 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #8e6e4d;
  font-family: Georgia, serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: normal;
  line-height: 1.15;
}

.info > p {
  margin-block: 0 1.25rem;
  color: #ddcfc0;
  font-size: 1.05rem;
  line-height: 1.75;
}

.info code {
  color: #f4d19b;
  overflow-wrap: anywhere;
}
</style>