<template>
    <div class="programs-wrapper">

        <!-- HEADER -->
        <h1 class="title">Choose Program</h1>
        <p class="subtitle">Follow a plan. Get real results.</p>

        <!-- PROGRAM LIST -->
        <div class="program-grid">
            <div class="program-card" v-for="(program, i) in programs" :key="i" @click="openProgram(program)">
                <NuxtImg :src="program.img" />
                <div class="overlay">
                    <h3>{{ program.name }}</h3>
                    <p>{{ program.level }}</p>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

/* 🔥 PROGRAMS */
const programs = [
    {
        name: "Beginner Full Body",
        level: "7 Days • Beginner",
        img: "/images/home1.jpg",
        exercises: [
            {
                name: "Push Ups",
                video: "https://www.youtube.com/embed/IODxDxX7oi4",
                description: "Chest exercise",
                muscles: ["Chest"],
                sets: "3 x 15",
                mistakes: ["Bad form"]
            },
            {
                name: "Squats",
                video: "https://www.youtube.com/embed/aclHkVaku9U",
                description: "Leg exercise",
                muscles: ["Legs"],
                sets: "4 x 12",
                mistakes: ["Knees forward"]
            }
        ]
    },
    {
        name: "Muscle Gain Split",
        level: "7 Days • Intermediate",
        img: "/images/home2.jpg",
        exercises: [
            {
                name: "Bench Press",
                video: "https://www.youtube.com/embed/rT7DgCr-3pg",
                description: "Chest strength",
                muscles: ["Chest"],
                sets: "4 x 10",
                mistakes: ["Bounce bar"]
            },
            {
                name: "Pull Ups",
                video: "https://www.youtube.com/embed/eGo4IYlbE5g",
                description: "Back strength",
                muscles: ["Back"],
                sets: "3 x 10",
                mistakes: ["Half reps"]
            }
        ]
    }
]

/* 🔥 OPEN */
function openProgram(program) {
    localStorage.setItem("program", JSON.stringify(program.exercises))
    router.push('/exercises-detail')
}
</script>