export type Tid = string
export type TImageUrl = string

// type Duration = number
// type isPublished = boolean
// type artist = null | string
// type album = undefined | string


export type TStatus = 'idle' | 'loading' | 'suceeded' | 'failed'

type TBase = {
  id: Tid
  createAt: string
  updateAt: string
}

export type TArtist = {
  name: string
  image: TImageUrl
  isVerified: boolean
} & TBase

export interface IBase {
  id: Tid
  createAt: string
  updateAt: string
}

interface IArtist extends IBase {
  name: string
  Image: TImageUrl
  isVerified: boolean
}

export interface ITrack extends IBase {
  artist: IArtist
  title: string
  duration: number
  isPublished: boolean 
}