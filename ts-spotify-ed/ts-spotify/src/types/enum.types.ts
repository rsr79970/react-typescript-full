// Лишний runtime: генерит JS-код даже если нужен только тип → увеличивает бандл
// Жёсткий и закрытый: нельзя расширять, нельзя использовать как обычный объект
// Слабая типизация: не даёт union из значений, string-enum теряет плюсы литералов
/* export enum EnumAudioQuality {
	LOW = '96',
	MEDIUM = '160',
	HIGH = '320',
	LOSSLESS = 'FLAC'
} */

export const AudioQuality = {
	LOW: '96',
	MEDIUM: '160',
	HIGH: '320',
	LOSSLESS: 'FLAC'
} as const

export type AudioQuality = (typeof AudioQuality)[keyof typeof AudioQuality]

let q: AudioQuality

q = AudioQuality.LOW
q = '320'

console.log(q)
