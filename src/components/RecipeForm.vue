<script setup>
import { ref, watch } from 'vue';
import { useRecipeValidation } from '@/composables/useRecipeValidation.js';

// Props and emits
const props = defineProps({
    recipeToEdit: {
        type: Object,
        default: null
    },
    saveErrorMessage: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['close', 'save']);

// Units for ingredients
const units = ['st', 'g', 'kg', 'ml', 'dl', 'l', 'tsk', 'msk', 'krm'];

// Function to create an empty recipe object
function createEmptyRecipe() {
    return {
        name: '',
        cookTime: null,
        tested: false,
        instructions: '',
        ingredients: []
    };
}

// Function to prepare a recipe for display
function prepareRecipe(data) {
    if (!data) {
        return createEmptyRecipe();
    }

    return {
        name: data.name,
        cookTime: data.cookTime,
        tested: data.tested,
        instructions: data.instructions,
        ingredients: data.ingredients.map((ingredient) => ({
            name: ingredient.name,
            amount: ingredient.amount,
            unit: units.includes(ingredient.unit) ? ingredient.unit : 'other',
            customUnit: units.includes(ingredient.unit) ? '' : ingredient.unit
        }))
    };
}

const recipe = ref(prepareRecipe(props.recipeToEdit));

const ingredientInput = ref({
    name: '',
    amount: null,
    unit: '',
    customUnit: ''
});

const {
    errors,
    resetErrors,
    validateName,
    validateCookTime,
    validateIngredients,
    validateIngredientInput,
    validateInstructions
} = useRecipeValidation(recipe, ingredientInput);

const editingIngredientIndex = ref(null);

watch(
    () => props.recipeToEdit,
    (newRecipe) => {
        recipe.value = prepareRecipe(newRecipe);
        resetErrors();
    }
);

// Functions to add and remove ingredients
function addIngredient() {
    errors.value.ingredientInput = validateIngredientInput();

    if (Object.keys(errors.value.ingredientInput).length > 0) {
        return;
    }

    if (editingIngredientIndex.value !== null) {
        recipe.value.ingredients[editingIngredientIndex.value] = {
            ...ingredientInput.value
        };
    } else {
        recipe.value.ingredients.push({
            ...ingredientInput.value
        });
    }

    errors.value.ingredientsMessage = '';

    ingredientInput.value = {
        name: '',
        amount: null,
        unit: '',
        customUnit: ''
    };

    editingIngredientIndex.value = null;
    errors.value.ingredientInput = {};
}

function removeIngredient(index) {
    recipe.value.ingredients.splice(index, 1);
}

// Function to edit an ingredient
function editIngredient(index) {
    ingredientInput.value = {
        ...recipe.value.ingredients[index]
    };
    editingIngredientIndex.value = index;
}

// Function to handle form submission
function handleSubmit() {
    const isNameValid = validateName();
    const isCookTimeValid = validateCookTime();
    const areIngredientsValid = validateIngredients();
    const areInstructionsValid = validateInstructions();

    if (!isNameValid || !isCookTimeValid || !areIngredientsValid || !areInstructionsValid) {
        return;
    }

    const recipeData = {
        name: recipe.value.name,
        cookTime: recipe.value.cookTime,
        tested: recipe.value.tested,
        instructions: recipe.value.instructions,
        ingredients: recipe.value.ingredients.map((ingredient) => ({
            name: ingredient.name,
            amount: ingredient.amount,
            unit: ingredient.unit === 'other'
                ? ingredient.customUnit.trim()
                : ingredient.unit
        }))
    };

    emit('save', recipeData);
}
</script>

<template>
    <div class="modal-backdrop fade show"></div>

    <div class="modal d-block" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="recipe-form-title">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">

                <div class="modal-header">
                    <h2 id="recipe-form-title" class="modal-title fs-5">
                        {{ recipeToEdit ? 'Redigera recept' : 'Lägg till nytt recept' }}
                    </h2>
                    <button type="button" class="btn-close" aria-label="Stäng" @click="emit('close')"></button>
                </div>

                <div class="modal-body">
                    <form id="recipe-form" novalidate @submit.prevent="handleSubmit">

                        <div class="mb-3">
                            <label for="recipe-name" class="form-label">
                                Receptets namn
                            </label>
                            <input id="recipe-name" v-model.trim="recipe.name" type="text" class="form-control"
                                :class="{ 'is-invalid': errors.name }" aria-describedby="recipe-name-error" required />
                            <div v-if="errors.name" id="recipe-name-error" class="invalid-feedback">
                                {{ errors.name }}
                            </div>
                        </div>

                        <div class="mb-3">
                            <label for="cook-time" class="form-label">
                                Tillagningstid (minuter)
                            </label>
                            <input id="cook-time" v-model.number="recipe.cookTime" type="number" min="1"
                                class="form-control" :class="{ 'is-invalid': errors.cookTime }"
                                aria-describedby="recipe-cook-time-error" required />
                            <div v-if="errors.cookTime" id="recipe-cook-time-error" class="invalid-feedback">
                                {{ errors.cookTime }}
                            </div>
                        </div>

                        <div class="mb-3">
                            <h3 class="fs-6">Ingredienser</h3>

                            <p v-if="errors.ingredientsMessage" class="text-danger">{{ errors.ingredientsMessage }}</p>

                            <div class="border rounded p-3 mb-3"
                                :class="{ 'border-danger': errors.ingredientsMessage }">
                                <div class="mb-2">
                                    <label for="ingredient-name" class="form-label">
                                        Ingrediens
                                    </label>
                                    <input id="ingredient-name" v-model.trim="ingredientInput.name" type="text"
                                        class="form-control" :class="{ 'is-invalid': errors.ingredientInput.name }"
                                        aria-describedby="ingredient-name-error" required />
                                    <div v-if="errors.ingredientInput.name" id="ingredient-name-error"
                                        class="invalid-feedback">
                                        {{ errors.ingredientInput.name }}
                                    </div>
                                </div>

                                <div class="mb-2">
                                    <label for="ingredient-amount" class="form-label">
                                        Mängd
                                    </label>
                                    <input id="ingredient-amount" v-model.number="ingredientInput.amount" type="number"
                                        min="0.01" step="any" class="form-control"
                                        :class="{ 'is-invalid': errors.ingredientInput.amount }"
                                        aria-describedby="ingredient-amount-error" required />
                                    <div v-if="errors.ingredientInput.amount" id="ingredient-amount-error"
                                        class="invalid-feedback">
                                        {{ errors.ingredientInput.amount }}
                                    </div>
                                </div>

                                <div class="mb-2">
                                    <label for="ingredient-unit" class="form-label">
                                        Enhet
                                    </label>
                                    <select id="ingredient-unit" v-model="ingredientInput.unit" class="form-select"
                                        :class="{ 'is-invalid': errors.ingredientInput.unit }"
                                        aria-describedby="ingredient-unit-error" required>
                                        <option value="" disabled>Välj enhet</option>
                                        <option v-for="unit in units" :key="unit" :value="unit">
                                            {{ unit }}
                                        </option>
                                        <option value="other">Annat</option>
                                    </select>
                                    <div v-if="errors.ingredientInput.unit" id="ingredient-unit-error"
                                        class="invalid-feedback">
                                        {{ errors.ingredientInput.unit }}
                                    </div>
                                </div>

                                <div v-if="ingredientInput.unit === 'other'" class="mb-2">
                                    <label for="custom-unit" class="form-label">
                                        Ange egen enhet
                                    </label>
                                    <input id="custom-unit" v-model.trim="ingredientInput.customUnit" type="text"
                                        class="form-control"
                                        :class="{ 'is-invalid': errors.ingredientInput.customUnit }"
                                        aria-describedby="custom-unit-error" required />
                                    <div v-if="errors.ingredientInput.customUnit" id="custom-unit-error"
                                        class="invalid-feedback">
                                        {{ errors.ingredientInput.customUnit }}
                                    </div>
                                </div>
                            </div>

                            <button type="button" class="btn btn-outline-secondary" @click="addIngredient">
                                {{ editingIngredientIndex !== null ? 'Spara ändring' : 'Lägg till ingrediens' }}
                            </button>
                            <ul v-if="recipe.ingredients.length > 0" class="list-group mt-3">
                                <li v-for="(ingredient, index) in recipe.ingredients" :key="index"
                                    class="list-group-item d-flex justify-content-between align-items-center">
                                    <span>
                                        {{ ingredient.amount }}
                                        {{ ingredient.unit === 'other' ? ingredient.customUnit : ingredient.unit }}
                                        {{ ingredient.name }}
                                    </span>

                                    <div class="d-flex gap-2">
                                        <button type="button" class="btn btn-outline-secondary btn-sm"
                                            @click="editIngredient(index)">
                                            Ändra
                                        </button>

                                        <button type="button" class="btn btn-outline-danger btn-sm"
                                            @click="removeIngredient(index)">
                                            Ta bort
                                        </button>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div class="mb-3">
                            <label for="instructions" class="form-label">
                                Tillagningsinstruktioner
                            </label>
                            <textarea id="instructions" v-model.trim="recipe.instructions" class="form-control" rows="6"
                                :class="{ 'is-invalid': errors.instructions }" aria-describedby="instructions-error"
                                required></textarea>
                            <div v-if="errors.instructions" id="instructions-error" class="invalid-feedback">
                                {{ errors.instructions }}
                            </div>
                        </div>

                        <div class="form-check">
                            <input id="recipe-tested" v-model="recipe.tested" type="checkbox"
                                class="form-check-input" />
                            <label for="recipe-tested" class="form-check-label">
                                Receptet är testat
                            </label>
                        </div>

                    </form>
                </div>
                <div v-if="saveErrorMessage" class="alert alert-danger mx-3 mt-3 mb-0" role="alert">
                    {{ saveErrorMessage }}
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" @click="emit('close')">
                       Avbryt
                    </button>

                    <button type="submit" form="recipe-form" class="btn btn-warning">
                        Spara recept
                    </button>
                </div>

            </div>
        </div>
    </div>
</template>
