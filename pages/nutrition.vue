<template>
  <div class="nutrition-page container py-4">

    <h1>Nutrition Guide</h1>
    <p class="subtitle">
      Eat smart. Train hard. Get results.
    </p>

    <!-- 🔥 CALORIE CALCULATOR -->
    <div class="section">
      <h2>Calories Calculator</h2>

      <div class="card">
        <input v-model.number="weight" type="number" placeholder="Weight (kg)" />
        <input v-model.number="height" type="number" placeholder="Height (cm)" />
        <input v-model.number="age" type="number" placeholder="Age" />

        <select v-model="goal">
          <option value="maintain">Maintain</option>
          <option value="gain">Gain</option>
          <option value="lose">Lose</option>
        </select>

        <button class="btn-primary" @click="calculateCalories">
          Calculate
        </button>

        <p v-if="calories" class="result">
          Your daily calories: <strong>{{ calories }}</strong> kcal
        </p>
      </div>
    </div>

    <!-- 🔥 BMI -->
    <div class="section">
      <h2>BMI Calculator</h2>

      <div class="card">
        <button class="btn-secondary" @click="calculateBMI">
          Calculate BMI
        </button>

        <p v-if="bmi" class="result">
          BMI: <strong>{{ bmi }}</strong> — {{ bmiStatus }}
        </p>
      </div>
    </div>

    <!-- DAILY DIET -->
    <div class="section">
      <h2>Daily Diet</h2>

      <div class="diet-card" v-for="meal in dailyDiet" :key="meal.title">
        <h3>{{ meal.title }}</h3>
        <p>{{ meal.desc }}</p>
      </div>
    </div>

    <!-- GOALS -->
    <div class="section">
      <h2>Choose Your Goal</h2>

      <div class="goal-cards">
        <div v-for="g in goals" :key="g.title" class="goal-card" :class="{ active: selectedGoal?.title === g.title }"
          @click="selectedGoal = g">
          {{ g.title }}
        </div>
      </div>

      <div v-if="selectedGoal" class="goal-info">
        <p>{{ selectedGoal.desc }}</p>
      </div>
    </div>

    <!-- SUPPLEMENTS -->
    <div class="section">
      <h2>Supplements</h2>

      <div class="supplement-card" v-for="s in supplements" :key="s.name">
        <h3>{{ s.name }}</h3>
        <p><b>What:</b> {{ s.what }}</p>
        <p><b>When:</b> {{ s.when }}</p>
        <p><b>Benefits:</b> {{ s.benefits }}</p>
        <p class="danger"><b>Risks:</b> {{ s.risks }}</p>
      </div>
    </div>

    <!-- 🔥 PREMIUM BLOCK -->
    <div class="premium-box">
      <h3>Get Personal Diet Plan</h3>
      <p>Custom meal plans based on your body & goal.</p>
      <button class="btn-primary w-100">Unlock Premium</button>
    </div>

  </div>
</template>



<script setup>
import { ref } from 'vue'

const weight = ref(null)
const height = ref(null)
const age = ref(null)
const goal = ref("maintain")

const calories = ref(null)
const bmi = ref(null)
const bmiStatus = ref("")

function calculateCalories() {
  if (!weight.value || !height.value || !age.value) return

  let bmr = 10 * weight.value + 6.25 * height.value - 5 * age.value + 5

  if (goal.value === "gain") bmr += 300
  if (goal.value === "lose") bmr -= 300

  calories.value = Math.round(bmr)
}

function calculateBMI() {
  if (!weight.value || !height.value) return

  let h = height.value / 100
  let value = weight.value / (h * h)

  bmi.value = value.toFixed(1)

  if (value < 18.5) bmiStatus.value = "Underweight"
  else if (value < 25) bmiStatus.value = "Normal"
  else if (value < 30) bmiStatus.value = "Overweight"
  else bmiStatus.value = "Obese"
}

/* DATA */
const dailyDiet = [
  { title: "Breakfast", desc: "Eggs, oats, banana." },
  { title: "Lunch", desc: "Chicken, rice, vegetables." },
  { title: "Dinner", desc: "Fish, salad, healthy fats." }
]

const goals = [
  { title: "Mass Gain", desc: "Eat more calories, focus on protein." },
  { title: "Fat Loss", desc: "Eat less, burn more, high protein." },
  { title: "Maintenance", desc: "Balanced diet, stay consistent." }
]

const supplements = [
  {
    name: "Protein",
    what: "Helps reach protein needs",
    when: "After workout",
    benefits: "Muscle growth",
    risks: "Overuse = kidney stress"
  },
  {
    name: "Creatine",
    what: "Boost strength",
    when: "Daily",
    benefits: "More power",
    risks: "Water retention"
  },
  {
    name: "BCAA",
    what: "Recovery amino acids",
    when: "During workout",
    benefits: "Less fatigue",
    risks: "Not needed always"
  }
]
</script>