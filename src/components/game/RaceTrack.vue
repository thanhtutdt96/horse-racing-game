<template>
  <div class="race-track bg-white border-2 border-blue-300 rounded-lg p-4">
    <div v-if="currentRace" class="mb-4 text-center">
      <h3 class="text-2xl font-bold text-green-800 mb-2">
        Round {{ currentRace.round }} - {{ currentRace.distance }}m
      </h3>
      <div class="flex justify-center items-center gap-4 mb-2">
        <div class="badge badge-lg" :class="raceStatusClass">
          {{ raceStatusText }}
        </div>
      </div>
    </div>

    <div v-if="!currentRace" class="text-center py-8">
      <div class="text-gray-500 text-lg">No active race</div>
      <div class="text-sm text-gray-400 mt-2">Click "Generate Horses" to start</div>
    </div>

    <div v-if="currentRace && currentRace.participants.length > 0" class="space-y-1">
      <HorseComponent
        v-for="participant in sortedParticipants"
        :key="participant.id"
        :horse="getHorseState(participant.id)"
      />
    </div>

    <div v-if="currentRace && currentRace.status === RaceStatus.Running" class="mt-4">
      <div class="flex justify-between text-sm text-gray-600 mb-1">
        <span>Race Progress</span>
        <span>{{ Math.round(averageProgress) }}%</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2">
        <div
          class="bg-green-600 h-2 rounded-full transition-all duration-500"
          :style="{ width: `${averageProgress}%` }"
        ></div>
      </div>
    </div>

    <div v-if="currentRace && currentRace.status === RaceStatus.Running" class="mt-4">
      <h4 class="font-semibold text-lg mb-2">Live Rankings</h4>
      <div class="bg-white rounded-lg p-3">
        <div
          v-for="(horse, index) in liveRankings"
          :key="horse.id"
          class="flex justify-between items-center py-1 px-2 rounded"
          :class="index < 3 ? 'bg-yellow-50' : ''"
        >
          <div class="flex items-center gap-2">
            <span class="font-bold text-sm w-6">{{ index + 1 }}.</span>
            <span class="w-3 h-3 rounded-full" :style="{ backgroundColor: horse.color }"></span>
            <span class="font-medium">{{ horse.name }}</span>
          </div>
          <div class="text-sm text-gray-600">{{ Math.round(horse.position) }}%</div>
        </div>
      </div>
    </div>

    <div
      v-if="
        currentRace && currentRace.status === RaceStatus.Completed && currentRace.results.length > 0
      "
      class="mt-4 text-center animate-bounce"
    >
      <div class="text-2xl">🏁</div>
      <div class="text-lg font-bold text-green-700">Race Complete!</div>
      <div class="text-sm text-gray-600">Winner: {{ currentRace.results[0]?.horse.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useStore } from "vuex";
import HorseComponent from "@/components/game/HorseComponent.vue";
import { type Horse, type GameState, RaceStatus } from "@/types";

const store = useStore<GameState>();

const currentRace = computed(() => store.getters.currentRace);
const horses = computed(() => store.state.horses);

const raceStatusClass = computed(() => {
  if (!currentRace.value) return "badge-ghost";
  switch (currentRace.value.status) {
    case RaceStatus.Pending:
      return "badge-warning";
    case RaceStatus.Running:
      return "badge-success";
    case RaceStatus.Completed:
      return "badge-info";
    default:
      return "badge-ghost";
  }
});

const raceStatusText = computed(() => {
  if (!currentRace.value) return "No Race";
  switch (currentRace.value.status) {
    case RaceStatus.Pending:
      return "Ready to Start";
    case RaceStatus.Running:
      return "Racing";
    case RaceStatus.Completed:
      return "Finished";
    default:
      return "Unknown";
  }
});

const sortedParticipants = computed(() => {
  if (!currentRace.value) return [];
  return [...currentRace.value.participants].sort((a, b) => a.id - b.id);
});

const getHorseState = (horseId: number): Horse => {
  const horse = horses.value.find((h: Horse) => h.id === horseId);
  return (
    horse || {
      id: horseId,
      name: "",
      color: "#000000",
      condition: 0,
      position: 0,
      speed: 0,
    }
  );
};

const averageProgress = computed(() => {
  if (!currentRace.value || currentRace.value.participants.length === 0) return 0;

  const totalProgress = currentRace.value.participants.reduce((sum: number, participant: Horse) => {
    const horse = getHorseState(participant.id);
    return sum + horse.position;
  }, 0);

  return totalProgress / currentRace.value.participants.length;
});

const liveRankings = computed(() => {
  if (!currentRace.value || currentRace.value.status !== "running") return [];

  return currentRace.value.participants
    .map((participant: Horse) => getHorseState(participant.id))
    .sort((a: Horse, b: Horse) => b.position - a.position);
});
</script>

<style scoped>
.race-track {
  min-height: 600px;
  background: linear-gradient(to bottom, #f0f9ff, #dcfce7);
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce {
  animation: bounce 1s infinite;
}
</style>
