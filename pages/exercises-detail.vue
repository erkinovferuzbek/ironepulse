<template>
    <div class="detail-wrapper">

        <!-- HEADER -->
        <div class="detail-header">
            <span @click="goBack">←</span>
            <h1>{{ currentExercise.name }}</h1>
        </div>

        <!-- VIDEO -->
        <div class="video-box">
            <iframe :src="currentExercise.video" frameborder="0" allowfullscreen>
            </iframe>
        </div>

        <!-- INFO -->
        <div class="section">
            <h2>Description</h2>
            <p>{{ currentExercise.description }}</p>
        </div>

        <div class="section">
            <h2>Muscles Worked</h2>
            <div class="tags">
                <span v-for="(m, i) in currentExercise.muscles" :key="i">{{ m }}</span>
            </div>
        </div>

        <div class="section">
            <h2>Sets & Reps</h2>
            <p>{{ currentExercise.sets }}</p>
        </div>

        <div class="section">
            <h2>Common Mistakes</h2>
            <ul>
                <li v-for="(m, i) in currentExercise.mistakes" :key="i">{{ m }}</li>
            </ul>
        </div>

        <!-- TIMER -->
        <div class="section">
            <h2>Rest Timer</h2>
            <p class="timer">{{ timeLeft }}s</p>
            <button class="btn-secondary" @click="startTimer">Start Rest</button>
        </div>

        <!-- BUTTONS -->
        <button class="start-btn" @click="completeExercise">
            ✅ Complete Exercise
        </button>

        <button v-if="nextExercise" class="next-btn" @click="goNext">
            ▶️ Next Exercise
        </button>

        <!-- CTA -->
        <button class="start-btn">Start Exercise</button>

    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goBack = () => router.back()

const program = ref([])

/* 🔥 LOAD PROGRAM */
onMounted(() => {
    const saved = localStorage.getItem("program")
    if (saved) {
        program.value = JSON.parse(saved)
        currentExercise.value = program.value[0]
        nextExercise.value = program.value[1]
    }
})

const index = ref(0)
const currentExercise = ref({})
const nextExercise = ref({})
</script>