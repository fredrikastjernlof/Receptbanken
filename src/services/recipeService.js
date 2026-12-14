const API_URL = 'http://localhost:3000/recipes';

// Get all recipes from the API
export async function getRecipes() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`Kunde inte hämta recepten. Status: ${response.status}`);
    }

    return await response.json();
}

// Create a new recipe in the API
export async function createRecipe(recipeData) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipeData)
    });

    if (!response.ok) {
        throw new Error(`Kunde inte spara receptet. Status: ${response.status}`);
    }

    return await response.json();
}

// Get a single recipe by ID from the API
export async function getRecipeById(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error(`Kunde inte hämta receptet. Status: ${response.status}`);
    }

    return await response.json();
}

// Update a recipe by ID in the API
export async function updateRecipe(id, recipeData) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipeData)
    });

    if (!response.ok) {
        throw new Error(`Kunde inte uppdatera receptet. Status: ${response.status}`);
    }

    return await response.json();
}

// Delete a recipe by ID from the API
export async function deleteRecipe(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error(`Kunde inte ta bort receptet. Status: ${response.status}`);
    }

    return await response.json();
}

