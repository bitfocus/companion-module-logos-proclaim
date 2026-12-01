// Reference data used in setting up actions and presets

import { combineRgb } from '@companion-module/base'
import { AppCommand, IndexedAppCommand, SimpleAppCommand } from '@hussra/logos-proclaim'

// Song parts - used in the go_to_song_part action and in constructing its presets
export type SongPart = {
	id: number
	label: string
	appCommand: IndexedAppCommand
	colours: number[]
	displayLabel?: string
}

export const SONG_PARTS: SongPart[] = [
	{ id: 0, label: 'Verse', appCommand: AppCommand.ShowSongLyricsVerseByIndex, colours: [0x660000, 0x880000, 0xaa0000] },
	{
		id: 3,
		label: 'Prechorus',
		appCommand: AppCommand.ShowSongLyricsPreChorusByIndex,
		colours: [0x666600],
		displayLabel: 'Pre-chorus',
	},
	{ id: 1, label: 'Chorus', appCommand: AppCommand.ShowSongLyricsChorusByIndex, colours: [0x888800] },
	{ id: 2, label: 'Bridge', appCommand: AppCommand.ShowSongLyricsBridgeByIndex, colours: [0x440044] },
	{
		id: 4,
		label: 'Interlude',
		appCommand: AppCommand.ShowSongLyricsInterludeByIndex,
		colours: [0x660066],
		displayLabel: 'Inter-lude',
	},
	{ id: 5, label: 'Tag', appCommand: AppCommand.ShowSongLyricsTagByIndex, colours: [0x880088] },
	{ id: 6, label: 'Ending', appCommand: AppCommand.ShowSongLyricsEndingByIndex, colours: [0xaa00aa] },
]

// How many songs to generate presets for
export const SONG_COUNT = 10

// How many verses to generate presets for
export const VERSE_COUNT = 6

// How many custom quick screens Proclaim supports
export const CUSTOM_QUICK_SCREEN_COUNT: number = 2

// Simple actions each have an action and matching preset, corresponding to a single
// Proclaim app command without index parameter
export type SimpleAction = {
	name: string
	appCommand: SimpleAppCommand
}

// Simple actions to generate actions for. The action IDs will be the name, converted to snake_case.
export const SIMPLE_ACTIONS = [
	// On/Off Air
	{
		name: 'Go On Air',
		appCommand: AppCommand.GoOnAir,
	},
	{
		name: 'Go Off Air',
		appCommand: AppCommand.GoOffAir,
	},

	// Slides
	{
		name: 'Previous Slide',
		appCommand: AppCommand.PreviousSlide,
	},
	{
		name: 'Next Slide',
		appCommand: AppCommand.NextSlide,
	},
	{
		name: 'Previous Service Item',
		appCommand: AppCommand.PreviousServiceItem,
	},
	{
		name: 'Next Service Item',
		appCommand: AppCommand.NextServiceItem,
	},

	// Service Parts
	{
		name: 'Start Pre Service',
		appCommand: AppCommand.StartPreService,
	},
	{
		name: 'Start Warm Up',
		appCommand: AppCommand.StartWarmUp,
	},
	{
		name: 'Start Service',
		appCommand: AppCommand.StartService,
	},
	{
		name: 'Start Post Service',
		appCommand: AppCommand.StartPostService,
	},

	// Media
	{
		name: 'Previous Audio Item',
		appCommand: AppCommand.PreviousPreviousAudioItem, // [sic]
	},
	{
		name: 'Next Audio Item',
		appCommand: AppCommand.NextAudioItem,
	},
	{
		name: 'Video Play',
		appCommand: AppCommand.VideoPlay,
	},
	{
		name: 'Video Pause',
		appCommand: AppCommand.VideoPause,
	},
	{
		name: 'Video Restart',
		appCommand: AppCommand.VideoRestart,
	},
	{
		name: 'Video Rewind',
		appCommand: AppCommand.VideoRewind,
	},
	{
		name: 'Video Fast Forward',
		appCommand: AppCommand.VideoFastForward,
	},

	// Quick Screens
	{
		name: 'Show Blank Quick Screen',
		appCommand: AppCommand.ShowBlankQuickScreen,
	},
	{
		name: 'Show Logo Quick Screen',
		appCommand: AppCommand.ShowLogoQuickScreen,
	},
	{
		name: 'Show No Text Quick Screen',
		appCommand: AppCommand.ShowNoTextQuickScreen,
	},
	{
		name: 'Show Text',
		appCommand: AppCommand.ShowText,
	},
	{
		name: 'Show Floating Hearts Quick Screen',
		appCommand: AppCommand.ShowFloatingHeartsQuickScreen,
	},
	{
		name: 'Show Floating Amens Quick Screen',
		appCommand: AppCommand.ShowFloatingAmensQuickScreen,
	},
	{
		name: 'Show Amen Quick Screen',
		appCommand: AppCommand.ShowAmenQuickScreen,
	},
	{
		name: 'Show Hallelujah Quick Screen',
		appCommand: AppCommand.ShowHallelujahQuickScreen,
	},
	{
		name: 'Show Praise The Lord Quick Screen',
		appCommand: AppCommand.ShowPraiseTheLordQuickScreen,
	},
	{
		name: 'Show He Is Risen Quick Screen',
		appCommand: AppCommand.ShowHeIsRisenQuickScreen,
	},
	{
		name: 'Show He Is Risen Indeed Quick Screen',
		appCommand: AppCommand.ShowHeIsRisenWhiteQuickScreen, // [sic]
	},
	{
		name: 'Show Last Slide',
		appCommand: AppCommand.ShowLastSlide,
	},
] as const satisfies readonly SimpleAction[]

// Colours for presets
export const COLOURS = {
	prevNext: {
		slide: 0x009900,
		item: 0x006600,
	},
	goTo: {
		servicePart: 0x000099,
		grouping: 0x0000ff,
		item: 0x4040ff,
		song: 0x8080ff,
	},
	quickScreen: {
		fullScreen: 0x994c00,
		floating: 0xcc6500,
	},
	media: {
		background: 0x003300,
		stopped: 0x990000,
	},
	active: 0xffff00,
	inactive: 0x333333,
	black: 0x000000,
	white: 0xffffff,
	statusInfo: 0x484848,
	onAir: 0xff0000,
	stageDirection: 0x990000,
	transparent: combineRgb(0, 0, 0, 0),
}

// Default style for presets, as a starting point to provide a consistent look and feel
export const DEFAULT_PRESET_STYLE = {
	size: 18,
	bgcolor: COLOURS.black,
	color: COLOURS.white,
}
