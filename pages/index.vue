<template>
  <div class="home-page container text-center py-4">
    <h1 style="font-size: 48px;">Iron<span style="color: #128024">Pulse</span> -</h1>
    <h2 class="visually-hidden">Раздел ассистента</h2>
    <h3>your personal online trainer!</h3>
    <p class="mt-3" style="color: #BCBCBC;">
      IronPulse fuels your journey, turning sweat into strength and effort into achievement.
      You’re not just training — you’re transforming!
    </p>
    <div class="cta-buttons">
      <button class="btn-primary">Start Training</button>
      <button class="btn-secondary">Choose Program</button>
    </div>
    <div class="image-gallery mt-4">
      <div class="image-grid">
        <div class="image-card large">
          <NuxtImg width="400" height="588" format="webp" loading="eager" class="large-image2 img"
            src="/images/home-large2.jpg" alt="Image 1" />
        </div>
        <div class="image-card large large-1">
          <NuxtImg format="webp" loading="eager" class="large-image img" src="/images/home-large1.jpg" alt="Image 2" />
        </div>
      </div>
      <!-- <div class="image-grid small mt-3">
        <div class="image-card small" v-for="(image, index) in images" :key="index">
          <NuxtImg width="90" height="105" loading="lazy" format="webp" :src="image" :alt="`Image ${index + 3}`" />
        </div>
      </div> -->
    </div>
    <div class="quick-start mt-5">
      <h3>Quick Start</h3>

      <div class="quick-cards">
        <div class="card">🔥 Lose Weight</div>
        <div class="card">💪 Gain Muscle</div>
        <div class="card">⚡ Stay Fit</div>
      </div>
    </div>

    <!-- PROGRAM PREVIEW -->
    <div class="program-preview mt-5">
      <h3>Start with a Program</h3>

      <div class="program-card">
        <p class="program-title">7-Day Beginner Program</p>
        <p class="program-desc">
          A complete weekly plan to kickstart your fitness journey.
        </p>

        <button class="btn-primary w-100">Start Program</button>
      </div>
    </div>

    <!-- EXERCISE PREVIEW -->
    <div class="exercise-preview mt-5">
      <h3>Popular Exercises</h3>

      <div class="exercise-list">
        <div class="exercise-card" v-for="(ex, i) in exercises" :key="i">
          <NuxtImg :src="ex.img" />
          <p>{{ ex.name }}</p>
        </div>
      </div>
    </div>
    <!-- <div class="third-gallery">
      <div>
        <h1 style="color: #F0A8E1">Your form is absolutely stellar!</h1>
        <p class="text-light">Grace in every movement, perfection in every rep!</p>
      </div>
      <div class="image-grid third">
        <div class="image-card special" v-for="(image, index) in thirdGalleryImages" :key="index">
          <NuxtImg format="webp" :src="image" :alt="`Image ${index + 5}`" />
        </div>
      </div>
    </div> -->

    <div>
      <h1 class="mt-3"><span style="color: #128024">Give it a go </span> and feel the difference!</h1>
      <p class="text-light">IronPulse will reveal the stronger, more confident you!</p>
    </div>

    <div class="second-gallery">
      <div class="background-image">
        <div class="image-container">
          <div class="image-card speciall">
            <NuxtImg format="webp" src="/images/home10.jpg" alt="Image 3" />
            <div class="zagruzit">Загрузи...</div>
          </div>
          <div class="image-galleryyy">
            <div class="image-card special me-2">
              <NuxtImg format="webp" loading="lazy" src="/images/home15.jpg" alt="Image 4" />
            </div>
            <div class="image-card special">
              <NuxtImg format="webp" loading="lazy" src="/images/home16.jpg" alt="Image 5" />
            </div>
          </div>
        </div>
      </div>
    </div>


  </div>
</template>
<script setup>
import { ref } from 'vue';
const images = ref([
  "/images/home4.jpg",
  "/images/home3.jpg",
  "/images/home2.jpg",
  "/images/home1.jpg"
]);
const thirdGalleryImages = ref([
  "/images/home10.jpg",
  "/images/home11.jpg",
  "/images/home12.jpg",
  "/images/home13.jpg",
  "/images/home14.jpg",
  "/images/home15.jpg",
  "/images/home16.jpg",
  "/images/home17.jpg"
]);
const exercises = ref([
  { name: "Push Ups", img: "/images/home1.jpg" },
  { name: "Squats", img: "/images/home2.jpg" },
  { name: "Pull Ups", img: "/images/home3.jpg" }
])
onMounted(() => {
  document.title = 'IronPulse';
  const meta = document.createElement('meta');
  meta.name = 'description';
  meta.content = 'Welcome to the IronPulse';
  document.head.appendChild(meta);
});
</script>