<script setup lang="ts">
import { computed } from "vue";
import { useStore } from "vuex";
import type { GameState } from "@/types";

const store = useStore<GameState>();

const horses = computed(() => store.state.horses);
const currentRace = computed(() => store.getters.currentRace);
</script>

<template>
  <div v-if="horses.length > 0 && !currentRace" class="mt-8">
    <div class="bg-white rounded-lg shadow-lg p-6">
      <h2 class="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span>🏇</span>
        Horse Roster
      </h2>
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
      >
        <div
          v-for="horse in horses"
          :key="horse.id"
          class="bg-gray-50 rounded-lg p-3 border-2 border-gray-200 hover:border-gray-300 transition-colors"
        >
          <div class="flex items-center gap-2 mb-2">
            <div
              class="w-4 h-4 rounded-full border border-gray-300"
              :style="{ backgroundColor: horse.color }"
            ></div>
            <div class="font-semibold text-sm">{{ horse.name }}</div>
          </div>
          <div class="text-xs text-gray-600">
            <div>ID: #{{ horse.id }}</div>
            <div class="flex items-center gap-1 mt-1">
              <span>Condition:</span>
              <div class="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  class="bg-green-500 h-2 rounded-full"
                  :style="{ width: `${horse.condition}%` }"
                ></div>
              </div>
              <span class="font-medium">{{ horse.condition }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.border-gray-200 {
  transition: all 0.2s ease-in-out;
}
</style>
