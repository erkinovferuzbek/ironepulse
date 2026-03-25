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
        :to="{ path: '/exercises-detail', query: { name: ex.name } }">
        <NuxtImg :src="ex.img" />
        <p>{{ ex.name }}</p>
      </NuxtLink>
    </div>

  </div>
</template>
<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()

const category = route.query.category || "Exercises"

const goBack = () => {
  router.push('/exercises-category')
}

/* 🔥 DATA */
const exercises = [
  { name: "Bench Press", category: "Chest", img: "/images/home1.jpg" },
  { name: "Push Ups", category: "Chest", img: "/images/home2.jpg" },

  { name: "Pull Ups", category: "Back", img: "/images/home3.jpg" },
  { name: "Deadlift", category: "Back", img: "/images/home4.jpg" },

  { name: "Bicep Curl", category: "Biceps", img: "/images/home1.jpg" },
  { name: "Hammer Curl", category: "Biceps", img: "/images/home2.jpg" },

  { name: "Tricep Dips", category: "Triceps", img: "/images/home3.jpg" },
  { name: "Pushdown", category: "Triceps", img: "/images/home4.jpg" },

  { name: "Squat", category: "Legs", img: "/images/home1.jpg" },
  { name: "Lunges", category: "Legs", img: "/images/home2.jpg" }
]

/* 🔥 FILTER */
const filteredExercises = computed(() => {
  return exercises.filter(e => e.category === category)
})
</script>
