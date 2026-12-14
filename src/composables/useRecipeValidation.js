import { ref, watch } from 'vue';

export function useRecipeValidation(recipe, ingredientInput) {

    const errors = ref({
        name: '',
        cookTime: '',
        ingredients: [],
        ingredientInput: {},
        ingredientsMessage: '',
        instructions: ''
    });

    function resetErrors() {
        errors.value = {
            name: '',
            cookTime: '',
            ingredients: [],
            ingredientInput: {},
            ingredientsMessage: '',
            instructions: ''
        };
    }

    // Validation functions
    function validateName() {
        if (!recipe.value.name.trim()) {
            errors.value.name = 'Du måste ange ett namn på receptet.';
            return false;
        }

        errors.value.name = '';
        return true;
    }

    function validateCookTime() {
        if (recipe.value.cookTime === null || recipe.value.cookTime < 1) {
            errors.value.cookTime = 'Tillagningstid måste vara minst 1 minut.';
            return false;
        }

        errors.value.cookTime = '';
        return true;
    }

    function validateIngredients() {
        let isValid = true;
        errors.value.ingredients = [];

        if (recipe.value.ingredients.length === 0) {
            errors.value.ingredientsMessage = 'Du måste ange minst en ingrediens.';
            return false;
        }

        errors.value.ingredientsMessage = '';

        recipe.value.ingredients.forEach((ingredient, index) => {
            const ingredientErrors = {};

            if (!ingredient.name.trim()) {
                ingredientErrors.name = 'Du måste ange ett namn på ingrediensen.';
                isValid = false;
            }

            if (ingredient.amount === null || ingredient.amount <= 0) {
                ingredientErrors.amount = 'Mängden måste vara större än 0.';
                isValid = false;
            }

            if (!ingredient.unit) {
                ingredientErrors.unit = 'Du måste välja en enhet.';
                isValid = false;
            } else if (ingredient.unit === 'other' && !ingredient.customUnit.trim()) {
                ingredientErrors.customUnit = 'Du måste ange en egen enhet.';
                isValid = false;
            }

            errors.value.ingredients[index] = ingredientErrors;
        });

        return isValid;
    }

    function validateIngredientInput() {
        const ingredientErrors = {};

        if (!ingredientInput.value.name.trim()) {
            ingredientErrors.name = 'Du måste ange ett namn på ingrediensen.';
        }

        if (ingredientInput.value.amount === null || ingredientInput.value.amount <= 0) {
            ingredientErrors.amount = 'Mängden måste vara större än 0.';
        }

        if (!ingredientInput.value.unit) {
            ingredientErrors.unit = 'Du måste välja en enhet.';
        } else if (ingredientInput.value.unit === 'other' && !ingredientInput.value.customUnit.trim()) {
            ingredientErrors.customUnit = 'Du måste ange en egen enhet.';
        }

        return ingredientErrors;
    }

    function validateInstructions() {
        if (!recipe.value.instructions.trim()) {
            errors.value.instructions = 'Du måste ange tillagningsinstruktioner.';
            return false;
        }

        errors.value.instructions = '';
        return true;
    }

    // Watchers to validate fields on change
    watch(
        () => recipe.value.name,
        () => {
            if (errors.value.name) {
                validateName();
            }
        }
    );

    watch(
        () => recipe.value.cookTime,
        () => {
            if (errors.value.cookTime) {
                validateCookTime();
            }
        }
    );

    watch(
        () => recipe.value.ingredients,
        () => {
            if (errors.value.ingredients.length > 0) {
                validateIngredients();
            }
        },
        { deep: true }
    );

    watch(
        () => recipe.value.instructions,
        () => {
            if (errors.value.instructions) {
                validateInstructions();
            }
        }
    );

    watch(
        ingredientInput,
        () => {
            if (Object.keys(errors.value.ingredientInput).length > 0) {
                errors.value.ingredientInput = validateIngredientInput();
            }
        },
        { deep: true }
    );

    return {
        errors,
        resetErrors,
        validateName,
        validateCookTime,
        validateIngredients,
        validateIngredientInput,
        validateInstructions
    };
}