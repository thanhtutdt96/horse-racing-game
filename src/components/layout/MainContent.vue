<script setup lang="ts">
import RaceTrack from "@/components/game/RaceTrack.vue";
import ResultsPanel from "@/components/game/ResultsPanel.vue";
</script>

<template>
  <main class="container mx-auto px-4 py-8">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2">
        <RaceTrack />
      </div>
      <div class="lg:col-span-1">
        <ResultsPanel />
      </div>
    </div>
  </main>
</template>
