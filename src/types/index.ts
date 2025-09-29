export type Horse = {
  id: number;
  name: string;
  color: string;
  condition: number;
  position: number;
  speed: number;
};

export enum RaceStatus {
  Pending = "pending",
  Running = "running",
  Completed = "completed",
}

export type Race = {
  id: number;
  round: number;
  distance: number;
  participants: Horse[];
  results: RaceResult[];
  status: "pending" | "running" | "completed";
  startTime?: number;
  duration: number;
};

export type RaceResult = {
  horse: Horse;
  position: number;
  finishTime: number;
};

export type GameState = {
  horses: Horse[];
  races: Race[];
  currentRaceIndex: number;
  isRacing: boolean;
  isPaused: boolean;
  gameStarted: boolean;
};
