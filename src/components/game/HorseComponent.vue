<template>
  <div class="relative h-16 w-full bg-green-100 border-b border-green-300 overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-r from-green-50 to-green-100">
      <div class="absolute inset-y-0 right-0 w-1 bg-red-600"></div>
      <div class="absolute inset-y-0 left-1/4 w-px bg-gray-300 opacity-50"></div>
      <div class="absolute inset-y-0 left-1/2 w-px bg-gray-300 opacity-50"></div>
      <div class="absolute inset-y-0 left-3/4 w-px bg-gray-300 opacity-50"></div>
    </div>

    <div
      class="absolute top-1/2 transform transition-all duration-150 ease-linear"
      :style="{
        left: `${horse.position}%`,
        transform: `translateY(-50%) translateX(-50%)`,
      }"
    >
      <div class="relative">
        <div
          class="text-2xl animate-bounce"
          :class="{ 'animate-pulse': isRunning }"
          :style="{ color: horse.color }"
        >
          🐎
        </div>

        <div
          v-if="showInfo"
          class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black bg-opacity-75 text-white text-xs rounded whitespace-nowrap z-10"
        >
          <div>{{ horse.name }}</div>
          <div>Condition: {{ horse.condition }}</div>
          <div>Speed: {{ horse.speed.toFixed(1) }}</div>
        </div>
      </div>
    </div>

    <div class="absolute left-2 top-1 text-xs font-bold text-gray-700">
      #{{ horse.id }} {{ horse.name }}
    </div>
    <div class="absolute right-2 top-1 text-xs font-bold text-gray-700">
      {{ Math.round(horse.position) }}%
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Horse } from "@/types";

interface Props {
  horse: Horse;
  showInfo?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showInfo: false,
});

const isRunning = computed(() => props.horse.speed > 0 && props.horse.position < 100);
</script>

<style scoped>
.animate-bounce {
  animation: bounce 0.5s infinite;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
}

.animate-pulse {
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}
</style>
