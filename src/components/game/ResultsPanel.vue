<template>
  <div class="results-panel bg-white border-2 border-gray-200 rounded-lg p-4 h-full">
    <h3 class="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">Race Results</h3>

    <div v-if="completedRaces.length === 0" class="text-center py-8 text-gray-500">
      <div class="text-lg">No races completed yet</div>
      <div class="text-sm mt-1">Results will appear here as races finish</div>
    </div>

    <div v-else class="space-y-6 max-h-[calc(600px-5rem)] overflow-y-auto">
      <RaceResultItem v-for="race in completedRaces" :key="race.id" :race="race" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useStore } from "vuex";
import RaceResultItem from "@/components/common/RaceResultItem.vue";
import type { GameState } from "@/types";

const store = useStore<GameState>();

const completedRaces = computed(() => store.getters.completedRaces);
</script>

<style scoped>
.results-panel {
  min-height: 600px;
  max-height: 600px;
}

/* Custom scrollbar for results */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}
</style>
