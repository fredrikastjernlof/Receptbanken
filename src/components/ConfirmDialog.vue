<script setup>
defineProps({
    message: {
        type: String,
        required: true
    },
    errorMessage: {
        type: String,
        default: ''
    },
    deleting: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['confirm', 'cancel']);
</script>

<template>
    <div class="modal-backdrop fade show"></div>

    <div class="modal d-block" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="confirm-dialog-title">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">
                    <h2 id="confirm-dialog-title" class="modal-title fs-5">
                        Bekräfta borttagning
                    </h2>
                    <button type="button" class="btn-close" aria-label="Stäng" @click="emit('cancel')"></button>
                </div>

                <div class="modal-body">
                    <p class="mb-0">{{ message }}</p>
                    <div v-if="errorMessage" class="alert alert-danger mt-3 mb-0" role="alert">
                        {{ errorMessage }}
                    </div>
                </div>

                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" @click="emit('cancel')">
                        Avbryt
                    </button>

                    <button type="button" class="btn btn-danger" :disabled="deleting" @click="emit('confirm')">
                        {{ deleting ? 'Tar bort...' : 'Ta bort recept' }}
                    </button>
                </div>

            </div>
        </div>
    </div>
</template>