<template>
    <div class="programs-page container py-4 pb-5">
        
        <!-- 🔙 BACK NAVIGATION -->
        <div v-if="view !== 'list'" class="nav-back" @click="goBack">
            <span>←</span> {{ view === 'days' ? $t('programs.back_to_programs') : selectedProgram.name }}
        </div>

        <!-- 🏢 HEADER (Only on list) -->
        <div v-if="view === 'list'" class="reveal">
            <h1 class="title">{{ $t('programs.title') }}</h1>
            <p class="subtitle">{{ $t('programs.subtitle') }}</p>
        </div>

        <!-- 🚀 VIEW: LIST OF PROGRAMS -->
        <div v-if="view === 'list'" class="program-grid">
            <div v-for="program in programs" :key="program.id" class="program-card reveal" @click="selectProgram(program)">
                <NuxtImg :src="program.img" loading="lazy" />
                <div class="badge">{{ program.level }}</div>
                <div class="overlay">
                    <h3>{{ program.name }}</h3>
                    <p>{{ $t('programs.days', { count: program.days.length }) }}</p>
                </div>
            </div>
        </div>

        <!-- 📅 VIEW: PROGRAM DAYS -->
        <div v-else-if="view === 'days'" class="program-days reveal">
            <h1 class="title">{{ selectedProgram.name }}</h1>
            <p class="subtitle mb-4">{{ selectedProgram.description }}</p>

            <div class="day-list">
                <div v-for="day in selectedProgram.days" :key="day.id" class="day-card" @click="selectDay(day)">
                    <div class="day-info">
                        <h4>{{ day.name }}</h4>
                        <p>{{ day.exercises.length > 0 ? day.exercises.length + ' Exercises' : 'Rest Day' }}</p>
                    </div>
                    <div v-if="day.exercises.length > 0" class="arrow">→</div>
                </div>
            </div>
        </div>

        <!-- 🏋️ VIEW: DAY EXERCISES -->
        <div v-else-if="view === 'exercises'" class="day-exercises reveal">
            <h1 class="title">{{ selectedDay.name }}</h1>
            <p class="subtitle">{{ selectedProgram.name }} • {{ selectedDay.exercises.length }} Exercises</p>

            <!-- START BUTTON -->
            <button v-if="selectedDay.exercises.length > 0" class="btn-primary w-100 py-3 mb-4 mt-2" @click="startTraining">
                🚀 {{ $t('programs.start_session') }}
            </button>

            <!-- EXERCISE LIST -->
            <div class="exercise-list-small">
                <div v-for="exId in selectedDay.exercises" :key="exId" class="ex-small-item">
                    <NuxtImg :src="getEx(exId)?.img" />
                    <div class="ex-small-info">
                        <h5>{{ getEx(exId)?.name }}</h5>
                        <p>{{ getEx(exId)?.difficulty }} • {{ getEx(exId)?.duration }}</p>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { programs } from '~/services/programService'
import { getExerciseById } from '~/services/exerciseService'

const router = useRouter()

/* NAVIGATION STATE */
const view = ref('list') // 'list', 'days', 'exercises'
const selectedProgram = ref(null)
const selectedDay = ref(null)

/* METHODS */
function selectProgram(program) {
    selectedProgram.value = program
    view.value = 'days'
    triggerReveal()
}

function selectDay(day) {
    if (day.exercises.length === 0) return // Rest day
    selectedDay.value = day
    view.value = 'exercises'
    triggerReveal()
}

function goBack() {
    if (view.value === 'exercises') view.value = 'days'
    else if (view.value === 'days') view.value = 'list'
    triggerReveal()
}

function getEx(id) {
    return getExerciseById(id)
}

function startTraining() {
    // Save current session data to localStorage for the training page
    const sessionData = {
        programId: selectedProgram.value.id,
        dayId: selectedDay.value.id,
        exercises: selectedDay.value.exercises
    }
    localStorage.setItem('active_session', JSON.stringify(sessionData))
    router.push('/training')
}

/* ANIMATION */
function triggerReveal() {
    nextTick(() => {
        const reveals = document.querySelectorAll('.reveal')
        reveals.forEach(el => el.classList.add('active'))
    })
}

onMounted(() => {
    // Initial reveals
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active')
            }
        })
    }, { threshold: 0.1 })
    reveals.forEach(el => observer.observe(el))
})
</script>

<style scoped>
@import "~/assets/css/programs.css";

/* Nuxt 3 doesn't auto-import CSS in script, but it is imported globally or we use this style tag */
.btn-primary {
    background: #00CFFF;
    border: none;
    color: black;
    font-weight: 800;
    text-transform: uppercase;
    border-radius: 16px;
    letter-spacing: 1px;
}
</style>