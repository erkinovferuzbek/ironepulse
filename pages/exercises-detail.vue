<template>
  <div class="detail-wrapper" v-if="exercise">
    <!-- HEADER -->
    <div class="detail-header">
      <div @click="goBack" class="back-btn">←</div>
      <h1>{{ $t(`exercises.${exercise.id}.name`) }}</h1>
      <div class="fav-btn" :class="{ active: isFavorite }" @click="toggleFavorite">
        {{ isFavorite ? '❤️' : '🤍' }}
      </div>
    </div>

    <!-- METADATA BAR -->
    <div class="meta-bar">
      <div class="meta-item">
        <span class="meta-label">{{ $t('exercises.detail.difficulty') }}</span>
        <span class="meta-value">{{ exercise.difficulty }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">{{ $t('exercises.detail.equipment') }}</span>
        <span class="meta-value">{{ exercise.equipment[0] }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">{{ $t('exercises.detail.duration') }}</span>
        <span class="meta-value">{{ exercise.duration }}</span>
      </div>
    </div>

    <!-- VIDEO -->
    <div class="video-box">
      <iframe :src="exercise.video" frameborder="0" allowfullscreen>
      </iframe>
    </div>

    <!-- INFO -->
    <div class="section">
      <h2>📖 {{ $t('exercises.detail.how_to') }}</h2>
      <p>{{ $t(`exercises.${exercise.id}.description`) }}</p>
    </div>

    <!-- INSTRUCTIONS -->
    <div class="section">
      <h2>📝 {{ $t('exercises.detail.instructions') }}</h2>
      <div class="instruction-list">
        <div v-for="(step, i) in $tm(`exercises.${exercise.id}.instructions`)" :key="i" class="instruction-step">
          <span class="step-text">{{ $rt(step) }}</span>
        </div>
      </div>
    </div>

    <!-- MUSCLES -->
    <div class="section">
      <h2>💪 {{ $t('exercises.detail.muscles') }}</h2>
      <div class="tags">
        <span v-for="(m, i) in $tm(`exercises.${exercise.id}.muscles`)" :key="i">{{ $rt(m) }}</span>
      </div>
    </div>

    <!-- SETS -->
    <div class="section">
      <h2>🔢 {{ $t('exercises.detail.sets') }}</h2>
      <p>{{ $t(`exercises.${exercise.id}.sets`) }}</p>
    </div>

    <!-- MISTAKES -->
    <div class="section">
      <h2>❌ {{ $t('exercises.detail.mistakes') }}</h2>
      <div class="mistake-list">
        <div v-for="(m, i) in $tm(`exercises.${exercise.id}.mistakes`)" :key="i" class="mistake-item">
          {{ $rt(m) }}
        </div>
      </div>
    </div>

    <!-- ACTIONS -->
    <div class="action-buttons">
      <button v-if="nextExercise" class="next-btn" @click="goNext">
        <span class="next-label">{{ $t('exercises.detail.next') }}:</span>
        <span class="next-name">{{ $t(`exercises.${nextExercise.id}.name`) }}</span>
        <span class="next-arrow">→</span>
      </button>
    </div>
  </div>
  <div v-else class="detail-wrapper">
    <p>{{ $t('exercises.detail.not_found') }}</p>
    <button class="next-btn" @click="goBack">{{ $t('exercises.detail.go_back') }}</button>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { getExerciseById, exercises } from "~/services/exerciseService";

const router = useRouter();
const route = useRoute();
const { t, tm, rt } = useI18n();

const exerciseId = computed(() => route.query.id);
const exercise = computed(() => getExerciseById(exerciseId.value));

const goBack = () => router.back();

/* 🔥 FAVORITES LOGIC */
const isFavorite = ref(false);

function checkFavorite() {
  if (!exercise.value) return;
  const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  isFavorite.value = favs.includes(exercise.value.id);
}

function toggleFavorite() {
  let favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  if (isFavorite.value) {
    favs = favs.filter(id => id !== exercise.value.id);
  } else {
    favs.push(exercise.value.id);
  }
  localStorage.setItem("favorites", JSON.stringify(favs));
  isFavorite.value = !isFavorite.value;
}

onMounted(() => {
  checkFavorite();
});

/* 🔥 NEXT EXERCISE LOGIC */
const nextExercise = computed(() => {
  if (!exercise.value) return null;
  const currentIndex = exercises.findIndex(ex => ex.id === exercise.value.id);
  // Find next in SAME category
  return exercises.slice(currentIndex + 1).find(ex => ex.category === exercise.value.category);
});

const nextExerciseId = computed(() => nextExercise.value?.id || null);

function goNext() {
  if (nextExerciseId.value) {
    router.push({ path: '/exercises-detail', query: { id: nextExerciseId.value } });
    setTimeout(checkFavorite, 100);
  }
}

/* 🔥 COMPLETE (Disabled as per user request) */
function completeExercise() {
  // Logic removed
}
</script>

<style scoped>
@import "~/assets/css/exercises-detail.css";
</style>
