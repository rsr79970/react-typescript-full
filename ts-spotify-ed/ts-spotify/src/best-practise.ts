/* interface IEntity {}      // I prefix для интерфейсов
type THelper = string     // T prefix для type aliases
enum EStatus {}          // E prefix для enum */

/* import type { IArtist } from './types/music.types'
import type { IPlaylist } from './types/playlist.types' */

// Плохо: один большой интерфейс
/* interface IBadTrack {
  // 50 полей...
}

// Хорошо: композиция
interface ITrackMetadata {
  id: string
  createdAt: Date
  updatedAt: Date
}

interface ITrackContent {
  title: string
  artist: IArtist
  playlist: IPlaylist
}

export interface ITrackR extends ITrackMetadata, ITrackContent {
  audioUrl: string
} */
