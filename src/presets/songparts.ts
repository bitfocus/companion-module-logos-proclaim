import type {
	CompanionButtonStepActions,
	CompanionPresetLocalVariable,
	CompanionSomePresetDefinition,
} from '@companion-module/base'
import { ServiceItemKind } from '@hussra/logos-proclaim'
import { COLOURS, DEFAULT_PRESET_STYLE, SONG_PARTS, VERSE_COUNT } from '../refdata.js'
import type { ModuleSchema } from '../main.js'
import { makeBackgroundElement, makeTextElement, type PresetsBuilderContext } from './index.js'
import type { FeedbacksSchema } from '../feedbacks.js'

export function createSongPartPresets(context: PresetsBuilderContext): void {
	context.definitions['go_to_song_part'] = makeSongPartPreset(context)

	context.sections.push({
		id: 'songparts',
		name: 'Song Parts',
		definitions: [
			{
				id: `verses`,
				name: `Verses`,
				type: 'template',
				description: `If you need more than ${VERSE_COUNT} verses, you can customise the number local variable to go to a different verse.`,
				presetId: 'go_to_song_part',
				templateVariableName: 'number',
				templateValues: [
					...new Array(VERSE_COUNT).fill(0).map((_v, index) => {
						return {
							value: `${index + 1}`,
							name: `Go To Verse ${index + 1}`,
						}
					}),
				],
				commonVariableValues: {
					part: 0,
				},
			},
			{
				id: `others`,
				name: `Other Parts`,
				type: 'template',
				description: `If you have multiple choruses, bridges etc. these presets will always go to the first chorus, bridge etc. but you can customise the number local variable if needed to go to a different chorus etc.`,
				presetId: 'go_to_song_part',
				templateVariableName: 'part',
				templateValues: [
					...new Array(SONG_PARTS.length - 1).fill(0).map((_v, index) => {
						return {
							value: `${index + 1}`,
							name: `Go To ${SONG_PARTS[index + 1].label} 1`,
						}
					}),
				],
				commonVariableValues: {
					number: 1,
				},
			},
		],
	})
}

function makeSongPartPreset(context: PresetsBuilderContext): CompanionSomePresetDefinition<ModuleSchema> {
	const steps: CompanionButtonStepActions<ModuleSchema>[] = [
		{
			down: [
				{
					actionId: 'go_to_song_part',
					options: {
						song_part: {
							isExpression: true,
							value: '$(local:part)',
						},
						item_index: {
							isExpression: true,
							value: '$(local:number)',
						},
					},
				},
			],
			up: [],
		},
	]

	const localVariables: CompanionPresetLocalVariable<FeedbacksSchema>[] = [
		{
			variableType: 'simple',
			variableName: 'part',
			startupValue: '0',
		},
		{
			variableType: 'simple',
			variableName: 'number',
			startupValue: '1',
		},
		{
			variableType: 'feedback',
			variableName: 'title',
			feedbackId: 'song_part_title',
			options: {
				song_part: {
					isExpression: true,
					value: '$(local:part)',
				},
				num: {
					isExpression: true,
					value: '$(local:number)',
				},
			},
		},
		{
			variableType: 'feedback',
			variableName: 'colour',
			feedbackId: 'song_part_colour',
			options: {
				song_part: {
					isExpression: true,
					value: '$(local:part)',
				},
				num: {
					isExpression: true,
					value: '$(local:number)',
				},
			},
		},
	]

	if (context.self.config.basicPresets) {
		return {
			type: 'simple',
			name: `Song Part`,
			style: {
				...DEFAULT_PRESET_STYLE,
				text: '$(local:title)',
			},
			steps: steps,
			feedbacks: [
				{
					feedbackId: 'internal:logicOperator',
					options: {
						operation: 'and',
					},
					children: {
						default: [
							{
								feedbackId: 'item_kind',
								options: {
									kind: ServiceItemKind[ServiceItemKind.SongLyrics],
								},
								isInverted: true,
							},
							{
								feedbackId: 'on_air',
								options: {},
							},
						],
					},
					style: {
						color: COLOURS.inactive,
						bgcolor: COLOURS.black,
					},
				},
			],
			localVariables: localVariables,
		}
	} else {
		return {
			type: 'layered',
			name: `Song Part`,
			elements: [
				makeBackgroundElement({
					isExpression: true,
					value: '$(local:colour)',
				}),
				makeTextElement('$(local:title)'),
			],
			steps: steps,
			feedbacks: [
				{
					feedbackId: 'internal:logicOperator',
					options: {
						operation: 'and',
					},
					children: {
						default: [
							{
								feedbackId: 'item_kind',
								options: {
									kind: ServiceItemKind[ServiceItemKind.SongLyrics],
								},
								isInverted: true,
							},
							{
								feedbackId: 'on_air',
								options: {},
							},
						],
					},
					styleOverrides: [
						{
							elementId: 'background',
							elementProperty: 'bgcolor',
							override: COLOURS.black,
						},
						{
							elementId: 'text',
							elementProperty: 'color',
							override: COLOURS.inactive,
						},
					],
				},
			],
			localVariables: localVariables,
		}
	}
}
