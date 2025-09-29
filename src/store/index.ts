import { createStore } from "vuex";
import type { GameState, Horse, Race, RaceResult } from "@/types";
import { RaceStatus } from "@/types";
import {
  TOTAL_HORSES,
  MAX_HORSE_CONDITION_SCORE,
  MAX_HORSE_PER_ROUND,
  HORSE_COLORS,
  HORSE_NAMES,
  ROUND_DISTANCES,
} from "@/constants";

const initialState: GameState = {
  horses: [],
  races: [],
  currentRaceIndex: 0,
  isRacing: false,
  isPaused: false,
  gameStarted: false,
};

export default createStore<GameState>({
  state: () => ({ ...initialState }),

  mutations: {
    SET_HORSES(state, horses: Horse[]) {
      state.horses = horses;
    },

    SET_RACES(state, races: Race[]) {
      state.races = races;
    },

    START_RACING(state) {
      state.isRacing = true;
      state.isPaused = false;
      state.gameStarted = true;
    },

    PAUSE_RACING(state) {
      state.isPaused = true;
      state.isRacing = false;
    },

    RESUME_RACING(state) {
      state.isPaused = false;
      state.isRacing = true;
    },

    STOP_RACING(state) {
      state.isRacing = false;
      state.isPaused = false;
    },

    UPDATE_HORSE_POSITION(state, { horseId, position }: { horseId: number; position: number }) {
      const horse = state.horses.find(h => h.id === horseId);
      if (horse) {
        horse.position = position;
      }
    },

    UPDATE_HORSE_SPEED(state, { horseId, speed }: { horseId: number; speed: number }) {
      const horse = state.horses.find(h => h.id === horseId);
      if (horse) {
        horse.speed = speed;
      }
    },

    SET_RACE_STATUS(
      state,
      { raceIndex, status }: { raceIndex: number; status: "pending" | "running" | "completed" }
    ) {
      if (state.races[raceIndex]) {
        state.races[raceIndex].status = status;
      }
    },

    SET_RACE_RESULTS(state, { raceIndex, results }: { raceIndex: number; results: RaceResult[] }) {
      if (state.races[raceIndex]) {
        state.races[raceIndex].results = results;
        state.races[raceIndex].status = "completed";
      }
    },

    SET_CURRENT_RACE_INDEX(state, index: number) {
      state.currentRaceIndex = index;
    },

    RESET_HORSE_POSITIONS(state) {
      state.horses.forEach(horse => {
        horse.position = 0;
        horse.speed = 0;
      });
    },

    RESET_GAME(state) {
      Object.assign(state, { ...initialState });
    },
  },

  actions: {
    generateHorses({ commit }) {
      const horses: Horse[] = [];

      for (let i = 0; i < TOTAL_HORSES; i++) {
        horses.push({
          id: i + 1,
          name: HORSE_NAMES[i]!,
          color: HORSE_COLORS[i]!,
          condition: Math.floor(Math.random() * MAX_HORSE_CONDITION_SCORE) + 1,
          position: 0,
          speed: 0,
        });
      }

      commit("SET_HORSES", horses);
    },

    generateRaceSchedule({ commit, state }) {
      const races: Race[] = [];

      for (let i = 0; i < 6; i++) {
        const shuffledHorses = [...state.horses].sort(() => Math.random() - 0.5);
        const participants = shuffledHorses.slice(0, MAX_HORSE_PER_ROUND);

        races.push({
          id: i + 1,
          round: i + 1,
          distance: ROUND_DISTANCES[i]!,
          participants: participants.map(h => ({ ...h })),
          results: [],
          status: RaceStatus.Pending,
          duration: ROUND_DISTANCES[i]! / 200 + Math.random() * 5 + 5,
        });
      }

      commit("SET_RACES", races);
    },

    startRacing({ commit, dispatch, state }) {
      if (!state.gameStarted && state.races.length === 0) {
        dispatch("generateHorses");
        dispatch("generateRaceSchedule");
      }

      commit("START_RACING");
      dispatch("runCurrentRace");
    },

    pauseRacing({ commit }) {
      commit("PAUSE_RACING");
    },

    resumeRacing({ commit, dispatch }) {
      commit("RESUME_RACING");
      dispatch("runCurrentRace");
    },

    async runCurrentRace({ commit, state, dispatch }) {
      const currentRace = state.races[state.currentRaceIndex];
      if (!currentRace || currentRace.status === RaceStatus.Completed) {
        return;
      }

      commit("SET_RACE_STATUS", { raceIndex: state.currentRaceIndex, status: RaceStatus.Running });
      commit("RESET_HORSE_POSITIONS");

      currentRace.participants.forEach(horse => {
        const baseSpeed = (horse.condition / MAX_HORSE_CONDITION_SCORE) * 2 + 1;
        const randomFactor = 0.8 + Math.random() * 0.4;
        commit("UPDATE_HORSE_SPEED", {
          horseId: horse.id,
          speed: baseSpeed * randomFactor,
        });
      });

      const raceResults: RaceResult[] = [];
      const raceStartTime = Date.now();
      currentRace.startTime = raceStartTime;

      return new Promise<void>(resolve => {
        const raceInterval = setInterval(() => {
          if (state.isPaused) {
            return;
          }

          let finishedHorses = 0;
          const currentTime = (Date.now() - raceStartTime) / 1000;

          currentRace.participants.forEach(horse => {
            const stateHorse = state.horses.find(h => h.id === horse.id);
            if (!stateHorse || stateHorse.position >= 100) {
              if (stateHorse && stateHorse.position >= 100) {
                finishedHorses++;
              }
              return;
            }

            const currentSpeed = stateHorse.speed;
            const expectedPosition = (currentTime / currentRace.duration) * 100 * currentSpeed;
            const newPosition = Math.min(100, expectedPosition);

            commit("UPDATE_HORSE_POSITION", {
              horseId: horse.id,
              position: newPosition,
            });

            if (newPosition >= 100 && !raceResults.some(r => r.horse.id === horse.id)) {
              raceResults.push({
                horse: { ...stateHorse },
                position: raceResults.length + 1,
                finishTime: currentTime,
              });
              finishedHorses++;
            }
          });

          if (finishedHorses >= currentRace.participants.length) {
            clearInterval(raceInterval);

            raceResults.sort((a, b) => a.finishTime - b.finishTime);
            raceResults.forEach((result, index) => {
              result.position = index + 1;
            });

            commit("SET_RACE_RESULTS", {
              raceIndex: state.currentRaceIndex,
              results: raceResults,
            });

            setTimeout(() => {
              if (state.currentRaceIndex < state.races.length - 1) {
                commit("SET_CURRENT_RACE_INDEX", state.currentRaceIndex + 1);
                if (state.isRacing) {
                  dispatch("runCurrentRace");
                }
              } else {
                commit("STOP_RACING");
              }
              resolve();
            }, 2000);
          }
        }, 100);
      });
    },
  },

  getters: {
    currentRace: state => {
      return state.races[state.currentRaceIndex] || null;
    },

    completedRaces: state => {
      return state.races.filter(race => race.status === RaceStatus.Completed);
    },

    allRacesCompleted: state => {
      return (
        state.races.length > 0 && state.races.every(race => race.status === RaceStatus.Completed)
      );
    },

    canStart: state => {
      return !state.isRacing && state.horses.length > 0;
    },

    raceProgress: state => {
      if (state.races.length === 0) return 0;
      const completedCount = state.races.filter(
        race => race.status === RaceStatus.Completed
      ).length;
      return (completedCount / state.races.length) * 100;
    },
  },
});
