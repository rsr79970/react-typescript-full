import type { ITrack } from "./music.types";

const recentyPlayed: ITrack[] = []
const topTracks: ReadonlyArray<ITrack[]> = []

type TAudioVizualizerBar = [frequency: number, amplitude: number]
const bars: TAudioVizualizerBar[] = [
  [60, 0.8]
]

type TTimeFormat = [minutes: number, seconds: number]
const timeFormat: TTimeFormat = [0, 0]

function formatDuration(duration: number):TTimeFormat {
  return [Math.floor(duration / 60), duration % 60]
}