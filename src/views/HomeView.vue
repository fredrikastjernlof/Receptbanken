<script setup>

</script>

<template>
  <main class="container py-5">
    <section class="container py-5">
      <div class="mx-auto" style="max-width: 800px;">
        <h1 class="mb-4">Välkommen till min receptbank!</h1>

        <p>
          Här samlar jag recept som jag älskar, gamla favoriter som alltid
          går hem och nya rätter som jag är sugen på att prova.
        </p>

        <p>
          Tanken är att Receptbanken ska vara en gemensam samlingsplats
          för mig och mina vänner. Här kan vi lägga in recept som vi vill
          testa tillsammans, samla idéer inför nästa kompishäng och se
          vilka rätter vi redan har provat.
        </p>

        <p>
          För det är ju något särskilt med att laga mat tillsammans!
          Ibland blir det en riktig fullträff, ibland kanske något vi
          aldrig lagar igen – men det brukar bli en rolig kväll oavsett.
        </p>

        <p class="mb-4">
          Så välkommen in och kika bland recepten. Kanske hittar vi
          nästa favoritmiddag här!
        </p>

        <RouterLink :to="{ name: 'recept' }" class="btn btn-warning">
          Kika bland recepten
        </RouterLink>
      </div>
    </section>
  </main>
</template>
