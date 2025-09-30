import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { createStore } from "vuex";
import ResultsPanel from "@/components/game/ResultsPanel.vue";
import type { GameState, Race, Horse, RaceResult } from "@/types";
import { RaceStatus } from "@/types";

// Mock the RaceResultItem component to avoid complex nested component testing
const MockRaceResultItem = {
  name: "RaceResultItem",
  props: ["race"],
  template: '<div class="mock-race-result">Race {{ race.round }} - {{ race.distance }}m</div>',
};

describe("ResultsPanel", () => {
  let store: ReturnType<typeof createStore<GameState>>;
  let mockHorses: Horse[];
  let mockRaces: Race[];
  let mockResults: RaceResult[];

  beforeEach(() => {
    // Set up mock data
    mockHorses = [
      { id: 1, name: "Thunder Bolt", color: "#FF6B6B", condition: 85, position: 100, speed: 0 },
      { id: 2, name: "Lightning Strike", color: "#4ECDC4", condition: 90, position: 100, speed: 0 },
    ];

    mockResults = [
      { horse: mockHorses[1]!, position: 1, finishTime: 12.34 },
      { horse: mockHorses[0]!, position: 2, finishTime: 12.67 },
    ];

    mockRaces = [
      {
        id: 1,
        round: 1,
        distance: 1200,
        participants: mockHorses,
        results: mockResults,
        status: RaceStatus.Completed,
        duration: 15.0,
        startTime: Date.now() - 15000,
      },
      {
        id: 2,
        round: 2,
        distance: 1400,
        participants: mockHorses,
        results: [],
        status: RaceStatus.Pending,
        duration: 17.0,
      },
    ];

    // Create mock store
    store = createStore<GameState>({
      state: () => ({
        horses: mockHorses,
        races: mockRaces,
        currentRaceIndex: 0,
        isRacing: false,
        isPaused: false,
        gameStarted: true,
      }),
      getters: {
        completedRaces: state => {
          return state.races.filter(race => race.status === RaceStatus.Completed);
        },
      },
    });
  });

  it("renders results panel header", () => {
    const wrapper = mount(ResultsPanel, {
      global: {
        plugins: [store],
        components: {
          RaceResultItem: MockRaceResultItem,
        },
      },
    });

    expect(wrapper.text()).toContain("Race Results");
  });

  describe("when no races are completed", () => {
    beforeEach(() => {
      // Create store with no completed races
      store = createStore<GameState>({
        state: () => ({
          horses: [],
          races: [
            {
              id: 1,
              round: 1,
              distance: 1200,
              participants: [],
              results: [],
              status: RaceStatus.Pending,
              duration: 15.0,
            },
          ],
          currentRaceIndex: 0,
          isRacing: false,
          isPaused: false,
          gameStarted: true,
        }),
        getters: {
          completedRaces: () => [],
        },
      });
    });

    it("shows no results message", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      expect(wrapper.text()).toContain("No races completed yet");
      expect(wrapper.text()).toContain("Results will appear here as races finish");
    });

    it("does not render race result items", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const raceItems = wrapper.findAllComponents(MockRaceResultItem);
      expect(raceItems).toHaveLength(0);
    });
  });

  describe("when races are completed", () => {
    it("renders race result items for completed races", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const raceItems = wrapper.findAllComponents(MockRaceResultItem);
      expect(raceItems).toHaveLength(1); // Only one completed race
    });

    it("passes correct race data to RaceResultItem", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const raceItem = wrapper.findComponent(MockRaceResultItem);
      expect(raceItem.props("race")).toEqual(mockRaces[0]); // First race (completed)
    });

    it("does not show no results message", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      expect(wrapper.text()).not.toContain("No races completed yet");
    });

    it("renders with proper scrollable container", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const scrollContainer = wrapper.find(".overflow-y-auto");
      expect(scrollContainer.exists()).toBe(true);
      expect(scrollContainer.classes()).toContain("space-y-6");
    });
  });

  describe("with multiple completed races", () => {
    beforeEach(() => {
      // Create multiple completed races
      const multipleCompletedRaces = mockRaces.map(race => ({
        ...race,
        status: RaceStatus.Completed,
        results: mockResults,
      }));

      store = createStore<GameState>({
        state: () => ({
          horses: mockHorses,
          races: multipleCompletedRaces,
          currentRaceIndex: 0,
          isRacing: false,
          isPaused: false,
          gameStarted: true,
        }),
        getters: {
          completedRaces: state => {
            return state.races.filter(race => race.status === RaceStatus.Completed);
          },
        },
      });
    });

    it("renders all completed races", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const raceItems = wrapper.findAllComponents(MockRaceResultItem);
      expect(raceItems).toHaveLength(2); // Both races are completed
    });

    it("renders races in order", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const raceItems = wrapper.findAllComponents(MockRaceResultItem);
      expect(raceItems[0]!.props("race").round).toBe(1);
      expect(raceItems[1]!.props("race").round).toBe(2);
    });
  });

  describe("reactivity", () => {
    it("updates when store state changes", async () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      // Initially only one completed race
      expect(wrapper.findAllComponents(MockRaceResultItem)).toHaveLength(1);

      // Complete the second race
      store.state.races[1]!.status = RaceStatus.Completed;
      store.state.races[1]!.results = mockResults;

      await wrapper.vm.$nextTick();

      // Should now show both completed races
      expect(wrapper.findAllComponents(MockRaceResultItem)).toHaveLength(2);
    });
  });

  describe("CSS classes and styling", () => {
    it("applies correct CSS classes to main container", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const mainContainer = wrapper.find(".results-panel");
      expect(mainContainer.exists()).toBe(true);
      expect(mainContainer.classes()).toContain("bg-white");
      expect(mainContainer.classes()).toContain("border-2");
      expect(mainContainer.classes()).toContain("border-gray-200");
      expect(mainContainer.classes()).toContain("rounded-lg");
      expect(mainContainer.classes()).toContain("p-4");
      expect(mainContainer.classes()).toContain("h-full");
    });

    it("applies correct height constraints", () => {
      const wrapper = mount(ResultsPanel, {
        global: {
          plugins: [store],
          components: {
            RaceResultItem: MockRaceResultItem,
          },
        },
      });

      const scrollContainer = wrapper.find(".overflow-y-auto");
      expect(scrollContainer.classes()).toContain("max-h-[calc(600px-5rem)]");
    });
  });
});
