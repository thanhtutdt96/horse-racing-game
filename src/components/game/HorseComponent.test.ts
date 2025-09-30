import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import HorseComponent from "@/components/game/HorseComponent.vue";
import type { Horse } from "@/types";

describe("HorseComponent", () => {
  const mockHorse: Horse = {
    id: 1,
    name: "Thunder Bolt",
    color: "#FF6B6B",
    condition: 85,
    position: 50,
    speed: 2.5,
  };

  it("renders horse information correctly", () => {
    const wrapper = mount(HorseComponent, {
      props: { horse: mockHorse },
    });

    expect(wrapper.text()).toContain("#1 Thunder Bolt");
    expect(wrapper.text()).toContain("50%"); // Position percentage
  });

  it("positions horse correctly based on position prop", () => {
    const wrapper = mount(HorseComponent, {
      props: { horse: mockHorse },
    });

    const horseElement = wrapper.find('[class*="absolute top-1/2"]');
    expect(horseElement.attributes("style")).toContain("left: 50%");
  });

  it("applies horse color to emoji", () => {
    const wrapper = mount(HorseComponent, {
      props: { horse: mockHorse },
    });

    const horseEmoji = wrapper.find('[class*="text-xl animate-bounce"]');
    expect(horseEmoji.attributes("style")).toContain("color: rgb(255, 107, 107)"); // #FF6B6B converted
  });

  it("shows horse emoji", () => {
    const wrapper = mount(HorseComponent, {
      props: { horse: mockHorse },
    });

    expect(wrapper.html()).toContain("🐎");
  });

  it("displays position percentage rounded", () => {
    const horseWithDecimal: Horse = {
      ...mockHorse,
      position: 47.8,
    };

    const wrapper = mount(HorseComponent, {
      props: { horse: horseWithDecimal },
    });

    expect(wrapper.text()).toContain("48%"); // Rounded from 47.8
  });

  describe("Info Tooltip", () => {
    it("does not show info tooltip by default", () => {
      const wrapper = mount(HorseComponent, {
        props: { horse: mockHorse },
      });

      const tooltip = wrapper.find('[class*="absolute bottom-full"]');
      expect(tooltip.exists()).toBe(false);
    });

    it("shows info tooltip when showInfo is true", () => {
      const wrapper = mount(HorseComponent, {
        props: {
          horse: mockHorse,
          showInfo: true,
        },
      });

      const tooltip = wrapper.find('[class*="absolute bottom-full"]');
      expect(tooltip.exists()).toBe(true);
    });

    it("displays correct info in tooltip", () => {
      const wrapper = mount(HorseComponent, {
        props: {
          horse: mockHorse,
          showInfo: true,
        },
      });

      const tooltipText = wrapper.find('[class*="absolute bottom-full"]').text();
      expect(tooltipText).toContain("Thunder Bolt");
      expect(tooltipText).toContain("Condition: 85");
      expect(tooltipText).toContain("Speed: 2.5");
    });

    it("formats speed to 1 decimal place in tooltip", () => {
      const horseWithPreciseSpeed: Horse = {
        ...mockHorse,
        speed: 2.789,
      };

      const wrapper = mount(HorseComponent, {
        props: {
          horse: horseWithPreciseSpeed,
          showInfo: true,
        },
      });

      const tooltipText = wrapper.find('[class*="absolute bottom-full"]').text();
      expect(tooltipText).toContain("Speed: 2.8");
    });
  });

  describe("Running State", () => {
    it("applies pulse animation when horse is running", () => {
      const runningHorse: Horse = {
        ...mockHorse,
        speed: 2.5,
        position: 30, // Less than 100
      };

      const wrapper = mount(HorseComponent, {
        props: { horse: runningHorse },
      });

      const horseEmoji = wrapper.find('[class*="text-xl animate-bounce"]');
      expect(horseEmoji.classes()).toContain("animate-pulse");
    });

    it("does not apply pulse animation when horse is not moving", () => {
      const stoppedHorse: Horse = {
        ...mockHorse,
        speed: 0,
        position: 30,
      };

      const wrapper = mount(HorseComponent, {
        props: { horse: stoppedHorse },
      });

      const horseEmoji = wrapper.find('[class*="text-xl animate-bounce"]');
      expect(horseEmoji.classes()).not.toContain("animate-pulse");
    });

    it("does not apply pulse animation when horse has finished", () => {
      const finishedHorse: Horse = {
        ...mockHorse,
        speed: 2.5,
        position: 100, // Finished
      };

      const wrapper = mount(HorseComponent, {
        props: { horse: finishedHorse },
      });

      const horseEmoji = wrapper.find('[class*="text-xl animate-bounce"]');
      expect(horseEmoji.classes()).not.toContain("animate-pulse");
    });
  });

  describe("Track Elements", () => {
    it("renders track background", () => {
      const wrapper = mount(HorseComponent, {
        props: { horse: mockHorse },
      });

      const trackBackground = wrapper.find('[class*="bg-gradient-to-r"]');
      expect(trackBackground.exists()).toBe(true);
    });

    it("renders finish line", () => {
      const wrapper = mount(HorseComponent, {
        props: { horse: mockHorse },
      });

      const finishLine = wrapper.find('[class*="bg-red-600"]');
      expect(finishLine.exists()).toBe(true);
    });

    it("renders distance markers", () => {
      const wrapper = mount(HorseComponent, {
        props: { horse: mockHorse },
      });

      const markers = wrapper.findAll('[class*="w-px bg-gray-300"]');
      expect(markers.length).toBe(3); // 25%, 50%, 75% markers
    });
  });

  describe("Props Validation", () => {
    it("handles horse at 0% position", () => {
      const startingHorse: Horse = {
        ...mockHorse,
        position: 0,
      };

      const wrapper = mount(HorseComponent, {
        props: { horse: startingHorse },
      });

      expect(wrapper.text()).toContain("0%");
      const horseElement = wrapper.find('[class*="absolute top-1/2"]');
      expect(horseElement.attributes("style")).toContain("left: 0%");
    });

    it("handles horse at 100% position", () => {
      const finishedHorse: Horse = {
        ...mockHorse,
        position: 100,
      };

      const wrapper = mount(HorseComponent, {
        props: { horse: finishedHorse },
      });

      expect(wrapper.text()).toContain("100%");
      const horseElement = wrapper.find('[class*="absolute top-1/2"]');
      expect(horseElement.attributes("style")).toContain("left: 100%");
    });

    it("handles different horse colors", () => {
      const greenHorse: Horse = {
        ...mockHorse,
        color: "#00FF00",
      };

      const wrapper = mount(HorseComponent, {
        props: { horse: greenHorse },
      });

      const horseEmoji = wrapper.find('[class*="text-xl animate-bounce"]');
      expect(horseEmoji.attributes("style")).toContain("color: rgb(0, 255, 0)"); // #00FF00 converted
    });

    it("handles long horse names", () => {
      const longNameHorse: Horse = {
        ...mockHorse,
        name: "Very Long Horse Name That Might Overflow",
      };

      const wrapper = mount(HorseComponent, {
        props: { horse: longNameHorse },
      });

      expect(wrapper.text()).toContain("Very Long Horse Name That Might Overflow");
    });
  });
});
