<script setup>
import { ref, onMounted } from 'vue';
import RecipeForm from '@/components/RecipeForm.vue';
import { getRecipes, createRecipe } from '@/services/recipeService.js';

const recipes = ref([]);
const loading = ref(true);
const errorMessage = ref('');
const showRecipeForm = ref(false);
const saveErrorMessage = ref('');

onMounted(async () => {
  try {
    recipes.value = await getRecipes();
  } catch (error) {
    console.error(error);
    errorMessage.value = 'Det gick inte att hämta recepten. Försök igen senare.';
  } finally {
    loading.value = false;
  }
});

async function saveRecipe(recipeData) {
  saveErrorMessage.value = '';

  try {
    const newRecipe = await createRecipe(recipeData);
    recipes.value.push(newRecipe);
    showRecipeForm.value = false;
  } catch (error) {
    console.error(error);
    saveErrorMessage.value = 'Det gick inte att spara receptet. Försök igen.';
  }
}
</script>

<template>
  <main class="container py-5">

    <h1>Våra recept</h1>
    <p>Här hittar du alla våra recept.</p>
    <button type="button" class="btn btn-warning" @click="showRecipeForm = true">
      + Lägg till nytt recept
    </button>

    <p v-if="saveErrorMessage" class="text-danger mt-3">
      {{ saveErrorMessage }}
    </p>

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
    <RecipeForm v-if="showRecipeForm" @close="showRecipeForm = false" @save="saveRecipe" />

  </main>
</template>
