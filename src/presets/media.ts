import { MediaState } from '@hussra/logos-proclaim'
import { COLOURS, DEFAULT_PRESET_STYLE } from '../refdata.js'
import type { PresetsBuilderContext } from './index.js'
import type { CompanionSomePresetDefinition, SomePresetActionEntry } from '@companion-module/base'
import type { ModuleSchema } from '../main.js'

export function createMediaPresets(context: PresetsBuilderContext): void {
	context.definitions['previous_audio_item'] = makeAudioPreset(context, 'Previous Audio Item', 'Prev Audio', {
		actionId: 'previous_audio_item',
		options: {},
	})

	context.definitions['next_audio_item'] = makeAudioPreset(context, 'Next Audio Item', 'Next Audio', {
		actionId: 'next_audio_item',
		options: {},
	})

	context.definitions['toggle_video_playback'] = {
		type: 'simple',
		name: 'Toggle Video Playback',
		style: {
			...DEFAULT_PRESET_STYLE,
			text: 'Video\n$(logos-proclaim:media_state)',
		},
		steps: [
			{
				down: [
					{
						actionId: 'toggle_video_playback',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [
			{
				feedbackId: 'media_state',
				options: {
					state: MediaState.Paused,
				},
				style: {
					bgcolor: 0xffa500,
					color: 0x000000,
				},
			},
		],
	}

	context.definitions['video_play'] = {
		type: 'simple',
		name: 'Video Play',
		style: {
			...DEFAULT_PRESET_STYLE,
			text: 'Video Play',
		},
		steps: [
			{
				down: [
					{
						actionId: 'video_play',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	context.definitions['video_pause'] = {
		type: 'simple',
		name: 'Video Pause',
		style: {
			...DEFAULT_PRESET_STYLE,
			text: 'Video Pause',
		},
		steps: [
			{
				down: [
					{
						actionId: 'video_pause',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	context.definitions['video_restart'] = {
		type: 'simple',
		name: 'Video Restart',
		style: {
			...DEFAULT_PRESET_STYLE,
			text: 'Video Restart',
		},
		steps: [
			{
				down: [
					{
						actionId: 'video_restart',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	context.definitions['video_rewind'] = {
		type: 'simple',
		name: 'Video Rewind',
		style: {
			...DEFAULT_PRESET_STYLE,
			text: 'Video Rewind',
		},
		steps: [
			{
				down: [
					{
						actionId: 'video_rewind',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	context.definitions['video_fast_forward'] = {
		type: 'simple',
		name: 'Video Fast Forward',
		style: {
			...DEFAULT_PRESET_STYLE,
			text: 'Video Fast Forward',
			size: 'auto',
		},
		steps: [
			{
				down: [
					{
						actionId: 'video_fast_forward',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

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
	action: SomePresetActionEntry<ModuleSchema>,
): CompanionSomePresetDefinition<ModuleSchema> {
	return {
		type: 'simple',
		name: name,
		style: {
			...DEFAULT_PRESET_STYLE,
			text: text,
			bgcolor: context.self.config.basicPresets ? COLOURS.black : COLOURS.media.background,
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
