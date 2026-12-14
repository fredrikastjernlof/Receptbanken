<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getRecipeById, updateRecipe, deleteRecipe } from '@/services/recipeService';
import RecipeForm from '@/components/RecipeForm.vue';
import ConfirmDialog from '@/components/ConfirmDialog.vue';


const route = useRoute();
const router = useRouter();

const recipe = ref(null);
const loading = ref(true);
const errorMessage = ref('');
const showRecipeForm = ref(false);
const showConfirmDialog = ref(false);
const updateErrorMessage = ref('');
const deleteErrorMessage = ref('');
const deleting = ref(false);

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

async function saveUpdatedRecipe(recipeData) {
    updateErrorMessage.value = '';

    try {
        const updatedRecipe = await updateRecipe(route.params.id, recipeData);
        recipe.value = updatedRecipe;
        showRecipeForm.value = false;
    } catch (error) {
        console.error(error);
        updateErrorMessage.value = 'Det gick inte att uppdatera receptet. Försök igen.';
    }
}

async function handleDeleteRecipe() {
    deleteErrorMessage.value = '';
    deleting.value = true;

    try {
        await deleteRecipe(route.params.id);
        showConfirmDialog.value = false;
        await router.push({ name: 'recept' });
    } catch (error) {
        console.error(error);
        deleteErrorMessage.value = 'Det gick inte att ta bort receptet. Försök igen.';
    } finally {
        deleting.value = false;
    }
}

function openDeleteDialog() {
    deleteErrorMessage.value = '';
    showConfirmDialog.value = true;
}

function openEditForm() {
    updateErrorMessage.value = '';
    showRecipeForm.value = true;
}
</script>

<template>
    <main class="container py-5">
        <p v-if="loading">Laddar recept...</p>

        <p v-else-if="errorMessage" class="text-danger">
            {{ errorMessage }}
        </p>

        <div v-else-if="recipe">
            <RouterLink :to="{ name: 'recept' }" class="d-inline-block mb-4 text-secondary">
                &larr; Tillbaka till recepten
            </RouterLink>
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
                <h1 class="mb-0">{{ recipe.name }}</h1>

                <div class="d-flex flex-wrap gap-2">
                    <button type="button" class="btn btn-warning" @click="openEditForm">
                        Redigera recept
                    </button>

                    <button type="button" class="btn btn-outline-danger" @click="openDeleteDialog">
                        Ta bort recept
                    </button>
                </div>
            </div>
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
        <RecipeForm v-if="showRecipeForm && recipe" :recipe-to-edit="recipe" :save-error-message="updateErrorMessage"
            @close="showRecipeForm = false" @save="saveUpdatedRecipe" />
        <ConfirmDialog v-if="showConfirmDialog" :message="`Är du säker på att du vill ta bort ${recipe.name}?`"
            :error-message="deleteErrorMessage" :deleting="deleting" @confirm="handleDeleteRecipe"
            @cancel="showConfirmDialog = false" />
    </main>
</template>