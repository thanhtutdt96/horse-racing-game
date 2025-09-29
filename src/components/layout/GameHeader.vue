<script setup lang="ts">
import { computed } from "vue";
import { useStore } from "vuex";
import type { GameState } from "@/types";

const store = useStore<GameState>();

const horses = computed(() => store.state.horses);
const isRacing = computed(() => store.state.isRacing);
const isPaused = computed(() => store.state.isPaused);
const gameStarted = computed(() => store.state.gameStarted);
const canStart = computed(() => store.getters.canStart);
const allRacesCompleted = computed(() => store.getters.allRacesCompleted);
const currentRace = computed(() => store.getters.currentRace);

const generateHorses = () => {
  store.dispatch("generateHorses");
  store.dispatch("generateRaceSchedule");
};

const toggleRacing = () => {
  if (isRacing.value) {
    store.dispatch("pauseRacing");
  } else if (isPaused.value) {
    store.dispatch("resumeRacing");
  } else {
    store.dispatch("startRacing");
  }
};

const resetGame = () => {
  store.commit("RESET_GAME");
};

const buttonText = computed(() => {
  if (allRacesCompleted.value) return "All Races Complete";
  if (isRacing.value) return "Pause Race";
  if (isPaused.value) return "Resume Race";
  if (gameStarted.value) return "Start Next Race";
  return "Start Racing";
});

const buttonClass = computed(() => {
  if (allRacesCompleted.value) return "btn-success";
  if (isRacing.value) return "btn-warning";
  if (isPaused.value) return "btn-info";
  return "btn-primary";
});
</script>

<template>
  <header class="shadow-lg border-b-4 border-blue-500 bg-blue-100">
    <div class="container mx-auto p-4">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 class="text-2xl font-bold text-gray-800 flex items-center gap-3">Horse Racing</h1>
          <div class="flex mt-4 min-h-8">
            <div class="flex gap-6 text-md font-medium text-gray-600">
              <div class="flex items-center gap-2">
                <span class="text-lg">🐎</span>
                <span>{{ horses.length }} horses registered</span>
              </div>
              <div v-if="currentRace" class="flex items-center gap-2">
                <span class="text-lg">🏃</span>
                <span>Round {{ currentRace.round }} of 6</span>
              </div>
              <div v-if="gameStarted" class="flex items-center gap-2">
                <span class="text-lg">📊</span>
                <span>{{ store.getters.completedRaces.length }} races completed</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex gap-4 flex-wrap justify-center">
          <button
            v-if="!allRacesCompleted"
            @click="generateHorses"
            class="btn btn-secondary btn-lg"
            :disabled="gameStarted && !allRacesCompleted"
          >
            Generate Horses
          </button>

          <button
            v-if="!allRacesCompleted"
            @click="toggleRacing"
            class="btn btn-lg"
            :class="buttonClass"
            :disabled="!canStart && !gameStarted"
          >
            <span v-if="isRacing" class="text-xl">Pause</span>
            <span v-else-if="isPaused" class="text-xl">Resume</span>
            {{ buttonText }}
          </button>

          <button v-if="gameStarted" @click="resetGame" class="btn btn-info btn-lg">
            Reset Game
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Custom animation for button loading state */
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Smooth transitions for all interactive elements */
.btn {
  transition: all 0.2s ease-in-out;
}

/* Custom hover effects */
.btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>
