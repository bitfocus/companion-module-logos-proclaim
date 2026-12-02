import type {
	CompanionButtonStepActions,
	CompanionSomePresetDefinition,
	SomePresetActionEntry,
} from '@companion-module/base'
import { MediaState, ServiceItemKind } from '@hussra/logos-proclaim'
import type { ModuleSchema } from '../main.js'
import { COLOURS, DEFAULT_PRESET_STYLE } from '../refdata.js'
import {
	nextAudio,
	prevAudio,
	videoFastForward,
	videoPause,
	videoPlay,
	videoRestart,
	videoRewind,
} from '../resources.js'
import { makeActiveElement, makeBackgroundElement, makeImageElement, type PresetsBuilderContext } from './index.js'

export function createMediaPresets(context: PresetsBuilderContext): void {
	context.definitions['previous_audio_item'] = makeAudioPreset(
		context,
		'Previous Audio Item',
		'Prev Audio',
		prevAudio,
		{
			actionId: 'previous_audio_item',
			options: {},
		},
	)

	context.definitions['next_audio_item'] = makeAudioPreset(context, 'Next Audio Item', 'Next Audio', nextAudio, {
		actionId: 'next_audio_item',
		options: {},
	})

	context.definitions['video_play'] = makeSimpleVideoPreset(context, 'Video Play', 'Video Play', videoPlay, {
		actionId: 'video_play',
		options: {},
	})

	context.definitions['video_pause'] = makeSimpleVideoPreset(context, 'Video Pause', 'Video Pause', videoPause, {
		actionId: 'video_pause',
		options: {},
	})

	context.definitions['video_restart'] = makeSimpleVideoPreset(
		context,
		'Video Restart',
		'Video Restart',
		videoRestart,
		{
			actionId: 'video_restart',
			options: {},
		},
	)

	context.definitions['video_rewind'] = makeSimpleVideoPreset(context, 'Video Rewind', 'Video Rewind', videoRewind, {
		actionId: 'video_rewind',
		options: {},
	})

	context.definitions['video_fast_forward'] = makeSimpleVideoPreset(
		context,
		'Video Fast Forward',
		'Video Fast Forward',
		videoFastForward,
		{
			actionId: 'video_fast_forward',
			options: {},
		},
	)

	context.definitions['toggle_video_playback'] = makeToggleVideoPlaybackPreset(context)

	context.sections.push({
		id: 'media',
		name: 'Media',
		definitions: [
			{
				id: 'audio',
				name: 'Audio',
				type: 'simple',
				presets: ['previous_audio_item', 'next_audio_item'],
			},
			{
				id: 'video',
				name: 'Video',
				type: 'simple',
				presets: [
					'toggle_video_playback',
					'video_play',
					'video_pause',
					'video_restart',
					'video_rewind',
					'video_fast_forward',
				],
			},
		],
	})
}

function makeAudioPreset(
	context: PresetsBuilderContext,
	name: string,
	text: string,
	png64: string,
	action: SomePresetActionEntry<ModuleSchema>,
): CompanionSomePresetDefinition<ModuleSchema> {
	return {
		type: 'simple',
		name: name,
		style: {
			...DEFAULT_PRESET_STYLE,
			text: context.self.config.basicPresets ? text : '',
			bgcolor: context.self.config.basicPresets ? COLOURS.black : COLOURS.media.background,
			png64: context.self.config.basicPresets ? undefined : png64,
		},
		steps: [
			{
				down: [action],
				up: [],
			},
		],
		feedbacks: [],
	}
}

function makeSimpleVideoPreset(
	context: PresetsBuilderContext,
	name: string,
	text: string,
	png64: string,
	action: SomePresetActionEntry<ModuleSchema>,
): CompanionSomePresetDefinition<ModuleSchema> {
	if (context.self.config.basicPresets) {
		return {
			type: 'simple',
			name: name,
			style: {
				...DEFAULT_PRESET_STYLE,
				text: text,
				bgcolor: context.self.config.basicPresets ? COLOURS.black : COLOURS.media.background,
				png64: context.self.config.basicPresets ? '' : png64,
			},
			steps: [
				{
					down: [action],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'item_kind',
					options: {
						kind: ServiceItemKind[ServiceItemKind.Video],
					},
					isInverted: true,
					style: {
						color: COLOURS.inactive,
						bgcolor: COLOURS.black,
					},
				},
			],
		}
	} else {
		return {
			type: 'layered',
			name: name,
			elements: [makeBackgroundElement(COLOURS.media.background), makeImageElement(png64)],
			steps: [
				{
					down: [action],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'item_kind',
					options: {
						kind: ServiceItemKind[ServiceItemKind.Video],
					},
					isInverted: true,
					styleOverrides: [
						{
							elementId: 'image',
							elementProperty: 'opacity',
							override: '20',
						},
					],
				},
			],
		}
	}
}

function makeToggleVideoPlaybackPreset(context: PresetsBuilderContext): CompanionSomePresetDefinition<ModuleSchema> {
	const steps: CompanionButtonStepActions<ModuleSchema>[] = [
		{
			down: [
				{
					actionId: 'toggle_video_playback',
					options: {},
				},
			],
			up: [],
		},
	]

	if (context.self.config.basicPresets) {
		return {
			type: 'simple',
			name: 'Toggle Video Playback',
			style: {
				...DEFAULT_PRESET_STYLE,
				text: 'Video\n$(logos-proclaim:media_state)',
			},
			steps: steps,
			feedbacks: [
				{
					feedbackId: 'item_kind',
					options: {
						kind: ServiceItemKind[ServiceItemKind.Video],
					},
					isInverted: true,
					style: {
						color: COLOURS.inactive,
						bgcolor: COLOURS.black,
					},
				},
				{
					feedbackId: 'media_state',
					options: {
						state: MediaState.Paused,
					},
					style: {
						bgcolor: COLOURS.media.stopped,
					},
				},
			],
		}
	} else {
		return {
			type: 'layered',
			name: 'Toggle Video Playback',
			elements: [
				makeBackgroundElement(COLOURS.media.background),
				{ ...makeImageElement(videoPlay, 'play'), enabled: false },
				{ ...makeImageElement(videoPause, 'pause'), enabled: false },
				makeActiveElement(),
			],
			steps: steps,
			feedbacks: [
				{
					feedbackId: 'item_kind',
					options: {
						kind: ServiceItemKind[ServiceItemKind.Video],
					},
					isInverted: true,
					styleOverrides: [
						{
							elementId: 'play',
							elementProperty: 'opacity',
							override: '20',
						},
						{
							elementId: 'pause',
							elementProperty: 'opacity',
							override: '20',
						},
					],
				},
				{
					feedbackId: 'media_state',
					options: {
						state: MediaState.Playing,
					},
					styleOverrides: [
						{
							elementId: 'pause',
							elementProperty: 'enabled',
							override: 'true',
						},
						{
							elementId: 'active',
							elementProperty: 'enabled',
							override: 'true',
						},
					],
				},
				{
					feedbackId: 'media_state',
					options: {
						state: MediaState.Paused,
					},
					styleOverrides: [
						{
							elementId: 'play',
							elementProperty: 'enabled',
							override: 'true',
						},
						{
							elementId: 'active',
							elementProperty: 'enabled',
							override: 'true',
						},
						{
							elementId: 'active',
							elementProperty: 'borderColor',
							override: COLOURS.media.stopped,
						},
					],
				},
			],
		}
	}
}
