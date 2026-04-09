<template>
  <div class="home-page">
    <!-- HERO SECTION -->
    <header class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">{{ $t('home.hero_title') }}</h1>
        <p class="hero-subtitle">{{ $t('home.hero_subtitle') }}</p>
        <div class="cta-buttons">
          <button class="btn-primary" @click="navigateTo('/exercises-category')">
            {{ $t('home.start_training') }}
          </button>
          <button class="btn-secondary" @click="navigateTo('/programs')">
            {{ $t('home.choose_program') }}
          </button>
        </div>
      </div>
    </header>

        <!-- FEATURED PROGRAM -->
    <section class="featured-section reveal">
      <div class="section-title">
        <h3>{{ $t('home.featured_program') }}</h3>
      </div>
      <div class="featured-program-card">
        <span class="program-tag">NEW</span>
        <div class="program-info">
          <h4>{{ $t('home.beginner_program') }}</h4>
          <p>{{ $t('home.beginner_desc') }}</p>
          <button class="btn-primary w-100" @click="navigateTo('/programs')">
            {{ $t('home.start_program') }}
          </button>
        </div>
      </div>
    </section>

    <!-- FITNESS GOALS (REPLACED QUICK START) -->
    <section class="reveal mt-4">
      <div class="section-title">
        <h3>{{ $t('home.fitness_goals') }}</h3>
      </div>
      <div class="goals-grid">
        <div class="goal-card" @click="navigateTo('/exercises-category')">
          <span class="goal-icon">🔥</span>
          <span class="goal-text">{{ $t('home.weight_loss') }}</span>
        </div>
        <div class="goal-card" @click="navigateTo('/exercises-category')">
          <span class="goal-icon">💪</span>
          <span class="goal-text">{{ $t('home.muscle_gain') }}</span>
        </div>
        <div class="goal-card" @click="navigateTo('/exercises-category')">
          <span class="goal-icon">⚡</span>
          <span class="goal-text">{{ $t('home.endurance') }}</span>
        </div>
      </div>
    </section>

    <!-- POPULAR EXERCISES (REAL DATA) -->
    <section class="exercises-section reveal">
      <div class="section-title">
        <h3>{{ $t('home.popular_exercises') }}</h3>
        <span class="see-all" @click="navigateTo('/exercises-category')">{{ $t('home.see_all') }}</span>
      </div>
      <div class="exercise-grid">
        <NuxtLink v-for="ex in popularExercises" :key="ex.id" :to="`/exercises-detail?id=${ex.id}`" class="exercise-item">
          <NuxtImg :src="ex.img" class="ex-image" />
          <div class="ex-name">{{ $t(`exercises.${ex.id}.name`) }}</div>
        </NuxtLink>
      </div>
    </section>

    <!-- DAILY MOTIVATION -->
    <section class="motivation-section reveal">
      <div class="quote-icon">❝</div>
      <h3 style="margin-bottom: 15px;">{{ $t('home.daily_motivation') }}</h3>
      <p class="quote-text">"{{ $t('home.daily_quote') }}"</p>
    </section>

    <!-- FOOTER TAGLINE -->
    <div class="text-center reveal">
      <h2 style="font-size: 20px; color: #00CFFF;">IronPulse</h2>
      <p class="text-center mb-0" style="color: #666; font-size: 12px; margin-top: 5px;">Build Your Legacy</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { exercises } from '~/services/exerciseService';

const router = useRouter();

// SEO Optimization
useSeoMeta({
  title: 'IronPulse - Your Personal AI Trainer',
  ogTitle: 'IronPulse - Transform Your Body',
  description: 'Personalized workouts and recovery plans tailored just for you.',
  ogDescription: 'IronPulse fuels your journey, turning sweat into strength.',
  ogImage: '/images/home-back.jpg',
  twitterCard: 'summary_large_image',
});

// Dynamic Popular Exercises (Top 4)
const popularExercises = computed(() => {
  return exercises.slice(0, 4);
});

const navigateTo = (path) => {
  router.push(path);
};

// Reveal Animation Logic
onMounted(() => {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));
});
</script>

<style scoped>
@import "~/assets/css/home.css";

/* Nuxt page transitions are handled in app.vue, 
   but local 'reveal' adds the extra aesthetic punch */
</style>