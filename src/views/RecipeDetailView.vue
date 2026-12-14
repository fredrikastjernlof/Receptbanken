<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { getRecipeById } from '@/services/recipeService';

const route = useRoute();

const recipe = ref(null);
const loading = ref(true);
const errorMessage = ref('');

onMounted(async () => {
    try {
        recipe.value = await getRecipeById(route.params.id);
    } catch (error) {
        console.error('Error fetching recipe:', error);
        errorMessage.value = 'Kunde inte hämta receptet.';
    } finally {
        loading.value = false;
    }
});
</script>

<template>
    <main class="container py-5">
        <p v-if="loading">Laddar recept...</p>

        <p v-else-if="errorMessage" class="text-danger">
            {{ errorMessage }}
        </p>

        <div v-else-if="recipe">
            <h1>{{ recipe.name }}</h1>

            <p>Tillagningstid: {{ recipe.cookTime }} minuter</p>
            <p>{{ recipe.tested ? 'Testat' : 'Inte testat' }}</p>

            <section class="mt-4">
                <h2>Ingredienser</h2>

                <ul class="list-group">
                    <li v-for="ingredient in recipe.ingredients" :key="ingredient._id" class="list-group-item">
                        {{ ingredient.amount }}
                        {{ ingredient.unit }}
                        {{ ingredient.name }}
                    </li>
                </ul>
            </section>

            <section class="mt-4">
                <h2>Tillagningsinstruktioner</h2>

                <p class="recipe-instructions">{{ recipe.instructions }}</p>
            </section>
        </div>
    </main>
</template>