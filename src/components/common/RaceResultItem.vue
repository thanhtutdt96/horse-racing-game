<template>
  <div class="bg-gray-50 rounded-lg p-4 border border-gray-200">
    <div class="flex justify-between items-center mb-3">
      <h4 class="font-semibold text-lg text-gray-800">
        Round {{ race.round }} ({{ race.distance }}m)
      </h4>
      <div class="badge badge-success">Completed</div>
    </div>

    <div class="flex justify-center gap-2 mb-4">
      <div
        v-for="(result, index) in race.results.slice(0, 3)"
        :key="result.horse.id"
        class="text-center"
      >
        <div class="relative mb-2">
          <div
            class="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
            :class="getPodiumClass(index)"
          >
            {{ index + 1 }}
          </div>
          <div
            class="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white"
            :style="{ backgroundColor: result.horse.color }"
          ></div>
        </div>
        <div class="text-xs font-medium text-gray-700 max-w-16 truncate">
          {{ result.horse.name }}
        </div>
        <div class="text-xs text-gray-500">{{ result.finishTime.toFixed(2) }}s</div>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="table table-xs w-full">
        <thead>
          <tr class="bg-gray-200">
            <th class="text-center">Pos</th>
            <th>Horse</th>
            <th class="text-center">Color</th>
            <th class="text-center">Condition</th>
            <th class="text-center">Time</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(result, index) in race.results"
            :key="result.horse.id"
            class="hover:bg-gray-50"
            :class="{
              'bg-yellow-50': index === 0,
              'bg-gray-50': index === 1,
              'bg-amber-50': index === 2,
            }"
          >
            <td class="text-center font-bold">
              <span v-if="index === 0">🥇</span>
              <span v-else-if="index === 1">🥈</span>
              <span v-else-if="index === 2">🥉</span>
              <span v-else>{{ result.position }}</span>
            </td>
            <td class="font-medium">{{ result.horse.name }}</td>
            <td class="text-center">
              <div
                class="w-4 h-4 rounded-full mx-auto border border-gray-300"
                :style="{ backgroundColor: result.horse.color }"
              ></div>
            </td>
            <td class="text-center">
              <div class="flex items-center justify-center">
                <div class="w-8 bg-gray-200 rounded-full h-1.5 mr-1">
                  <div
                    class="bg-green-500 h-1.5 rounded-full"
                    :style="{ width: `${result.horse.condition}%` }"
                  ></div>
                </div>
                <span class="text-xs">{{ result.horse.condition }}</span>
              </div>
            </td>
            <td class="text-center font-mono text-sm">{{ result.finishTime.toFixed(2) }}s</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Race } from "../../types";

interface Props {
  race: Race;
}

defineProps<Props>();

const getPodiumClass = (index: number): string => {
  switch (index) {
    case 0:
      return "bg-yellow-500"; // Gold
    case 1:
      return "bg-gray-400"; // Silver
    case 2:
      return "bg-amber-600"; // Bronze
    default:
      return "bg-gray-300";
  }
};
</script>

<style scoped>
.table-xs th,
.table-xs td {
  padding: 0.25rem 0.5rem;
}
</style>
