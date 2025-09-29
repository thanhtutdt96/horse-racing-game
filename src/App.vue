<script setup lang="ts">
import GameHeader from "@/components/layout/GameHeader.vue";
import MainContent from "@/components/layout/MainContent.vue";
import HorseRoster from "@/components/game/HorseRoster.vue";
import GameFooter from "@/components/layout/GameFooter.vue";
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <GameHeader />
    <MainContent />
    <HorseRoster />
    <GameFooter />
  </div>
</template>

<style scoped>
/* Global layout styles */
</style>
