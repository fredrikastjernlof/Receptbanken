<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'

const route = useRoute()

const isMenuOpen = ref(false)

function closeMenu() {
    isMenuOpen.value = false
}
</script>

<template>
    <header>
        <nav class="navbar navbar-expand-lg">
            <div class="container">

                <!-- Logo and brand -->
                <RouterLink class="navbar-brand d-flex align-items-center gap-2" to="/" @click="closeMenu">
                    <Icon icon="mdi:chef-hat" class="brand-icon" aria-hidden="true" />
                    <span>Receptbanken</span>
                </RouterLink>

                <!-- Mobile menu button -->
                <button class="navbar-toggler" type="button" aria-controls="main-menu" :aria-expanded="isMenuOpen"
                    aria-label="Visa eller dölj menyn" @click="isMenuOpen = !isMenuOpen">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <!-- Navigation menu -->
                <div id="main-menu" class="collapse navbar-collapse" :class="{ show: isMenuOpen }">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <RouterLink class="nav-link" to="/" @click="closeMenu">
                                Start
                            </RouterLink>
                        </li>

                        <li class="nav-item">
                            <RouterLink class="nav-link" to="/recept"
                                :class="{ 'router-link-active': route.path.startsWith('/recept/') }" @click="closeMenu">
                                Recept
                            </RouterLink>
                        </li>

                        <li class="nav-item">
                            <RouterLink class="nav-link" to="/om-vue" @click="closeMenu">
                                Om Vue
                            </RouterLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </header>
</template>