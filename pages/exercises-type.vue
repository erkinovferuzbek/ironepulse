<template>
  <div class="ex-wrapper">

    <!-- HEADER -->
    <div class="ex-header">
      <h1>{{ category }}</h1>
      <span @click="goBack">✕</span>
    </div>

    <!-- LIST -->
    <div class="ex-grid">
      <NuxtLink v-for="(ex, i) in filteredExercises" :key="i" class="ex-card"
        :to="{ path: '/exercises-detail', query: { id: ex.id } }">
        <NuxtImg :src="ex.img" />
        <p>{{ $t(`exercises.${ex.id}.name`) }}</p>
      </NuxtLink>
    </div>

  </div>
</template>
<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'
import { getExercisesByCategory } from '~/services/exerciseService'

const route = useRoute()
const router = useRouter()

const category = route.query.category || "Exercises"

const goBack = () => {
  router.push('/exercises-category')
}

/* 🔥 FILTERED EXERCISES FROM SERVICE */
const filteredExercises = computed(() => {
  return getExercisesByCategory(category)
})
</script>
