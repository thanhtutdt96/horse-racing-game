import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import RaceResultItem from "@/components/common/RaceResultItem.vue";
import type { Race, RaceResult, Horse } from "@/types";
import { RaceStatus } from "@/types";

describe("RaceResultItem", () => {
  const mockHorses: Horse[] = [
    { id: 1, name: "Thunder Bolt", color: "#FF6B6B", condition: 85, position: 100, speed: 2.5 },
    { id: 2, name: "Lightning Strike", color: "#4ECDC4", condition: 90, position: 100, speed: 2.8 },
    { id: 3, name: "Storm Chaser", color: "#45B7D1", condition: 75, position: 100, speed: 2.2 },
    { id: 4, name: "Wind Runner", color: "#96CEB4", condition: 80, position: 100, speed: 2.4 },
  ];

  const mockResults: RaceResult[] = [
    { horse: mockHorses[1]!, position: 1, finishTime: 12.34 },
    { horse: mockHorses[0]!, position: 2, finishTime: 12.67 },
    { horse: mockHorses[3]!, position: 3, finishTime: 13.12 },
    { horse: mockHorses[2]!, position: 4, finishTime: 13.45 },
  ];

  const mockRace: Race = {
    id: 1,
    round: 1,
    distance: 1200,
    participants: mockHorses,
    results: mockResults,
    status: RaceStatus.Completed,
    duration: 15.0,
    startTime: Date.now() - 15000,
  };

  it("renders race information correctly", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    expect(wrapper.text()).toContain("Round 1 (1200m)");
    expect(wrapper.text()).toContain("Completed");
  });

  it("displays podium for top 3 horses", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    const podiumItems = wrapper.findAll('[class*="size-12"]');
    expect(podiumItems).toHaveLength(3);

    // Check podium positions
    expect(podiumItems[0]!.text()).toBe("1");
    expect(podiumItems[1]!.text()).toBe("2");
    expect(podiumItems[2]!.text()).toBe("3");

    // Check horse names in podium
    expect(wrapper.text()).toContain("Lightning Strike"); // 1st place
    expect(wrapper.text()).toContain("Thunder Bolt"); // 2nd place
    expect(wrapper.text()).toContain("Wind Runner"); // 3rd place
  });

  it("applies correct podium styling classes", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    const podiumItems = wrapper.findAll('[class*="size-12"]');

    // Gold for 1st place
    expect(podiumItems[0]!.classes()).toContain("bg-yellow-500");

    // Silver for 2nd place
    expect(podiumItems[1]!.classes()).toContain("bg-gray-400");

    // Bronze for 3rd place
    expect(podiumItems[2]!.classes()).toContain("bg-amber-600");
  });

  it("displays horse colors in podium", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    const colorIndicators = wrapper.findAll('[class*="absolute -top-1 -right-1"]');
    expect(colorIndicators).toHaveLength(3);

    // Check that color styles are applied (hex colors are converted to rgb by the browser)
    expect(colorIndicators[0]!.attributes("style")).toContain(
      "background-color: rgb(78, 205, 196)"
    ); // Lightning Strike #4ECDC4
    expect(colorIndicators[1]!.attributes("style")).toContain(
      "background-color: rgb(255, 107, 107)"
    ); // Thunder Bolt #FF6B6B
    expect(colorIndicators[2]!.attributes("style")).toContain(
      "background-color: rgb(150, 206, 180)"
    ); // Wind Runner #96CEB4
  });

  it("displays finish times in podium", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    expect(wrapper.text()).toContain("12.34s"); // 1st place time
    expect(wrapper.text()).toContain("12.67s"); // 2nd place time
    expect(wrapper.text()).toContain("13.12s"); // 3rd place time
  });

  it("renders complete results table", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    const tableRows = wrapper.findAll("tbody tr");
    expect(tableRows).toHaveLength(4); // All 4 horses

    // Check table headers
    expect(wrapper.text()).toContain("Pos");
    expect(wrapper.text()).toContain("Horse");
    expect(wrapper.text()).toContain("Color");
    expect(wrapper.text()).toContain("Condition");
    expect(wrapper.text()).toContain("Time");
  });

  it("displays medal emojis for top 3 positions", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    expect(wrapper.html()).toContain("🥇"); // Gold medal
    expect(wrapper.html()).toContain("🥈"); // Silver medal
    expect(wrapper.html()).toContain("🥉"); // Bronze medal
  });

  it("shows position numbers for 4th place and below", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    const tableRows = wrapper.findAll("tbody tr");
    const fourthPlaceCell = tableRows[3]!.find("td:first-child");
    expect(fourthPlaceCell.text()).toBe("4");
  });

  it("displays horse names in results table", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    mockResults.forEach(result => {
      expect(wrapper.text()).toContain(result.horse.name);
    });
  });

  it("shows horse condition bars correctly", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    const conditionBars = wrapper.findAll('[class*="bg-green-500 h-1.5"]');
    expect(conditionBars).toHaveLength(4);

    // Check condition percentages are displayed
    mockResults.forEach(result => {
      expect(wrapper.text()).toContain(result.horse.condition.toString());
    });
  });

  it("displays finish times in results table", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    mockResults.forEach(result => {
      expect(wrapper.text()).toContain(`${result.finishTime.toFixed(2)}s`);
    });
  });

  it("applies correct row styling for winners", () => {
    const wrapper = mount(RaceResultItem, {
      props: { race: mockRace },
    });

    const tableRows = wrapper.findAll("tbody tr");

    // 1st place should have golden background
    expect(tableRows[0]!.classes()).toContain("bg-yellow-50");

    // Other places should not have winner styling
    expect(tableRows[1]!.classes()).not.toContain("bg-yellow-50");
    expect(tableRows[2]!.classes()).not.toContain("bg-yellow-50");
    expect(tableRows[3]!.classes()).not.toContain("bg-yellow-50");
  });

  it("handles race with no results gracefully", () => {
    const emptyRace: Race = {
      ...mockRace,
      results: [],
    };

    const wrapper = mount(RaceResultItem, {
      props: { race: emptyRace },
    });

    expect(wrapper.text()).toContain("Round 1 (1200m)");
    expect(wrapper.text()).toContain("Completed");

    // Should not crash and should render table structure
    expect(wrapper.find("table").exists()).toBe(true);
  });

  it("handles race with fewer than 3 results", () => {
    const partialRace: Race = {
      ...mockRace,
      results: mockResults.slice(0, 2), // Only 2 results
    };

    const wrapper = mount(RaceResultItem, {
      props: { race: partialRace },
    });

    const podiumItems = wrapper.findAll('[class*="size-12"]');
    expect(podiumItems).toHaveLength(2); // Only 2 podium positions

    const tableRows = wrapper.findAll("tbody tr");
    expect(tableRows).toHaveLength(2); // Only 2 table rows
  });
});
