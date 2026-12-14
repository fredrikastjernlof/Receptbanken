<script setup>
defineProps({
    recipe: {
        type: Object,
        required: true
    }
});
</script>

<template>
    <RouterLink
        :to="{ name: 'recept-detaljer', params: { id: recipe._id } }"
        class="text-decoration-none text-reset"
    >
        <article class="card h-100">
            <div class="card-body">
                <h3 class="card-title h5">{{ recipe.name }}</h3>

                <p class="card-text">
                    Tillagningstid: {{ recipe.cookTime }} minuter
                </p>

                <p class="card-text">
                    {{ recipe.tested ? 'Testat' : 'Inte testat' }}
                </p>
            </div>
        </article>
    </RouterLink>
</template>