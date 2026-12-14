<script setup>
import { ref, onMounted } from 'vue';
import RecipeForm from '@/components/RecipeForm.vue';

const recipes = ref([]);
const loading = ref(true);
const errorMessage = ref('');
const showRecipeForm = ref(false);

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:3000/recipes');
    if (!response.ok) {
      throw new Error(`Något gick fel vid hämtning av recept. Status: ${response.status}`);
    }
    recipes.value = await response.json();

    console.log('Recept hämtade:', recipes.value);
  } catch (error) {
    console.error(error);
    errorMessage.value = 'Det gick inte att hämta recepten. Försök igen senare.';
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <main class="container py-5">

    <h1>Våra recept</h1>
    <p>Här hittar du alla våra recept.</p>
    <button type="button" class="btn btn-warning" @click="showRecipeForm = true">
      + Lägg till nytt recept
    </button>

    <section class="mt-4">
      <h2>Receptlista</h2>

      <p v-if="loading">
        Laddar recept...
      </p>

      <p v-else-if="errorMessage">
        {{ errorMessage }}
      </p>

      <div v-else-if="recipes.length === 0" class="text-center">
        <p>Inga recept hittades.</p>
      </div>

      <ul v-else class="list-unstyled">
        <li v-for="recipe in recipes" :key="recipe._id">
          {{ recipe.name }}
        </li>
      </ul>
    </section>
    <RecipeForm v-if="showRecipeForm" @close="showRecipeForm = false" />

  </main>
</template>
