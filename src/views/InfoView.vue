<template>
  <main>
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
      undersidor i webbapplikationen. Exempelvis behövde jag använde mig av <RouterView/> i filen 
      App.vue för att visa rätt vy när jag öppnade en adress. När jag fått routingen till att 
      fungera gick det smidigt att bygga vidare webbapplikationen.
    </p>
  </main>
</template>