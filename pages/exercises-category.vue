<template>
    <div class="style-wrapper">
        <h1 class="style-heading"><span class="highlight">Choose</span><br><span
                style="font-family: Futura PT, sans-serif">your section</span></h1>
        <div class="style-grid">
            <NuxtLink :to="{ path: '/exercises-type', query: { category: style.title } }" class="style-card"
                v-for="(style, i) in styles" :key="i" :style="{ backgroundImage: `url(${style.img})` }"
                style="text-decoration: none;">
                <div>
                    <p class="style-title">{{ style.title }}</p>
                </div>
            </NuxtLink>
        </div>
    </div>
</template>
<script setup>
const styles = [
    { title: 'Chest', img: '/images/chest.jpg', link: 'http://localhost:3000/styles-type/' },
    { title: 'Triceps', img: '/images/triceps.jpg' },
    { title: 'Back', img: '/images/back.jpg' },
    { title: 'Biceps', img: '/images/biceps.jpg' },
    { title: 'Shoulders', img: '/images/shoulders.jpg' },
    { title: 'Legs', img: '/images/legs.jpg' },
    { title: 'Forearms', img: '/images/forearms.jpg' },
    { title: 'Calf', img: '/images/calf.jpg' },
    { title: 'ABS', img: '/images/abs.jpg' },
    { title: 'ABS', img: '/images/abs.jpg' }
]
</script>