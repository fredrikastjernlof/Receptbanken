<script setup>
import RecipeCard from '@/components/RecipeCard.vue';

defineProps({
    recipes: {
        type: Array,
        required: true
    }
});
</script>

<template>
    <div class="row g-3">
        <div
            v-for="recipe in recipes"
            :key="recipe._id"
            class="col-12 col-md-6 col-lg-4"
        >
            <RecipeCard :recipe="recipe" />
        </div>
    </div>
</template>