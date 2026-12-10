import { type CompanionActionDefinitions } from '@companion-module/base'
import { AppCommand, DisplayableServiceItemKind, MediaState, QuickScreenKind } from '@hussra/logos-proclaim'
import { SONG_PARTS, SIMPLE_ACTIONS, CUSTOM_QUICK_SCREEN_COUNT } from './refdata.js'
import type ModuleInstance from './main.js'

type SimpleActionId<Name extends string> = Name extends `${infer Word} ${infer Rest}`
	? `${Lowercase<Word>}_${SimpleActionId<Rest>}`
	: Lowercase<Name>

type SimpleActionIds = SimpleActionId<(typeof SIMPLE_ACTIONS)[number]['name']>

type BaseActionsSchema = {
	reconnect: {
		options: Record<never, never>
	}
	on_air_toggle: {
		options: Record<never, never>
	}
	go_to_service_item: {
		options: {
			num: number
		}
	}
	go_to_service_item_by_id: {
		options: {
			id: string
			slide: number
		}
	}
	go_to_service_item_by_title: {
		options: {
			title: string
			exact: boolean
			slide: number
		}
	}
	go_to_slide: {
		options: {
			num: number
		}
	}
	go_to_song: {
		options: {
			num: number
		}
	}
	go_to_song_part: {
		options: {
			song_part: number
			item_index: number
		}
	}
	go_to_grouping_by_id: {
		options: {
			id: string
		}
	}
	go_to_grouping_by_title: {
		options: {
			title: string
			exact: boolean
		}
	}
	show_custom_quick_screen: {
		options: {
			num: number
		}
	}
	toggle_blank_quick_screen: {
		options: Record<never, never>
	}
	toggle_logo_quick_screen: {
		options: Record<never, never>
	}
	toggle_no_text_quick_screen: {
		options: Record<never, never>
	}
	toggle_custom_quick_screen: {
		options: {
			num: number
		}
	}
	toggle_video_playback: {
		options: Record<never, never>
	}
}

export type ActionsSchema = BaseActionsSchema & Record<SimpleActionIds, { options: Record<never, never> }>

/**
 * Register module actions
 *
 * @param self - the module instance
 */
export const UpdateActions = function (self: ModuleInstance): void {
	const actions: Partial<CompanionActionDefinitions<ActionsSchema>> = {
		reconnect: {
			name: 'Reconnect',
			options: [],
			callback: async () => {
				await self.proclaimAPI.reconnect()
			},
		},

		on_air_toggle: {
			name: 'Toggle On Air',
			options: [],
			callback: async () => {
				if (self.proclaimAPI.status.onAir) {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.GoOffAir })
				} else {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.GoOnAir })
				}
			},
		},

		go_to_service_item: {
			name: 'Go To Service Item by Index',
			options: [
				{
					id: 'num',
					type: 'number',
					label: 'Service Item Number',
					default: 1,
					min: 1,
					max: 254,
				},
			],
			callback: async (event) => {
				await self.proclaimAPI.sendAppCommand({ command: AppCommand.GoToServiceItem, index: event.options.num })
			},
		},

		go_to_service_item_by_id: {
			name: 'Go To Service Item by ID',
			options: [
				{
					id: 'lbl',
					type: 'static-text',
					label: 'Note',
					description: 'You will only be able to configure this feedback when Proclaim is on air',
					value: '',
				},
				{
					id: 'id',
					type: 'dropdown',
					label: 'Item ID',
					default: '',
					choices: (self.proclaimAPI.status.presentation?.serviceItems ?? [])
						.filter((item) => Object.keys(DisplayableServiceItemKind).includes(item.kind))
						.map((item) => {
							return { id: item.id, label: item.title }
						}),
				},
				{
					id: 'slide',
					type: 'number',
					label: 'Slide Number',
					default: 1,
					min: 1,
					max: 254,
				},
			],
			callback: async (event) => {
				await self.proclaimAPI.goToServiceItemAndSlide(event.options.id, event.options.slide - 1)
			},
		},

		go_to_service_item_by_title: {
			name: 'Go To Service Item by Title',
			options: [
				{
					id: 'lbl',
					type: 'static-text',
					label: 'Item to match',
					value: 'Enter a title to match (either exactly or within the item title).',
				},
				{
					id: 'title',
					type: 'textinput',
					label: 'Item Title',
					default: '',
				},
				{
					id: 'exact',
					type: 'checkbox',
					label: 'Exact title match?',
					default: true,
				},
				{
					id: 'slide',
					type: 'number',
					label: 'Slide Number',
					default: 1,
					min: 1,
					max: 254,
				},
			],
			callback: async (event) => {
				const item = self.proclaimAPI.status.presentation?.serviceItems.find((item) => {
					return event.options.exact
						? item.title === event.options.title
						: item.title.indexOf(event.options.title) !== -1
				})

				if (!item) return

				await self.proclaimAPI.goToServiceItemAndSlide(item.id, event.options.slide - 1)
			},
		},

		go_to_slide: {
			name: 'Go To Slide',
			options: [
				{
					id: 'num',
					type: 'number',
					label: 'Slide Number',
					default: 1,
					min: 1,
					max: 254,
				},
			],
			callback: async (event) => {
				await self.proclaimAPI.sendAppCommand({ command: AppCommand.GoToSlide, index: event.options.num })
			},
		},

		go_to_song: {
			name: 'Go To Song',
			options: [
				{
					id: 'num',
					type: 'number',
					label: 'Song Number',
					default: 1,
					min: 1,
					max: 254,
				},
			],
			callback: async (event) => {
				await self.proclaimAPI.sendAppCommand({ command: AppCommand.GoToSong, index: event.options.num })
			},
		},

		go_to_song_part: {
			name: 'Go To Song Part',
			options: [
				{
					type: 'dropdown',
					id: 'song_part',
					label: 'Song Part',
					default: 0,
					choices: SONG_PARTS,
				},
				{
					id: 'item_index',
					type: 'number',
					label: 'Index',
					default: 1,
					min: 1,
					max: 254,
				},
			],
			callback: async (event) => {
				await self.proclaimAPI.sendAppCommand({
					command: SONG_PARTS[event.options.song_part].appCommand,
					index: event.options.item_index,
				})
			},
		},

		go_to_grouping_by_id: {
			name: 'Go To Group by ID',
			options: [
				{
					id: 'lbl',
					type: 'static-text',
					label: 'Group to match',
					value:
						'Pick an exact section from the drop-down. You will only be able to pick from the drop-down when Proclaim is on air',
				},
				{
					id: 'id',
					type: 'dropdown',
					label: 'Group ID',
					default: '',
					choices: [
						{ id: '', label: '-- None --' },
						...self.proclaimAPI.status.groupings.map((grouping) => {
							return { id: grouping.id, label: grouping.title }
						}),
					],
				},
			],
			callback: async (event) => {
				const grouping = self.proclaimAPI.status.groupings?.find((grouping) => {
					return grouping.id === event.options.id
				})

				if (!grouping) return

				const items = self.proclaimAPI.status.presentation?.serviceItems
					.slice(grouping.first + 1, grouping.last)
					?.filter((item) => Object.keys(DisplayableServiceItemKind).includes(item.kind))
				if (!items || items.length == 0) return

				await self.proclaimAPI.goToServiceItemAndSlide(items[0].id)
			},
		},

		go_to_grouping_by_title: {
			name: 'Go To Group by Title',
			options: [
				{
					id: 'lbl',
					type: 'static-text',
					label: 'Group to match',
					value: 'Enter a title to match (either exactly or within the section title).',
				},
				{
					id: 'title',
					type: 'textinput',
					label: 'Group Title',
					default: '',
				},
				{
					id: 'exact',
					type: 'checkbox',
					label: 'Exact title match?',
					default: true,
				},
			],
			callback: async (event) => {
				const grouping = self.proclaimAPI.status.groupings?.find((grouping) => {
					return event.options.exact
						? grouping.title === event.options.title
						: grouping.title.indexOf(event.options.title) !== -1
				})

				if (!grouping) return

				const items = self.proclaimAPI.status.presentation?.serviceItems
					.slice(grouping.first + 1, grouping.last)
					?.filter((item) => Object.keys(DisplayableServiceItemKind).includes(item.kind))
				if (!items || items.length == 0) return

				await self.proclaimAPI.goToServiceItemAndSlide(items[0].id)
			},
		},

		toggle_blank_quick_screen: {
			name: 'Toggle Blank Quick Screen',
			options: [],
			callback: async () => {
				if (QuickScreenKind.Blank == self.proclaimAPI.status.quickScreenKind) {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowLastSlide })
				} else {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowBlankQuickScreen })
				}
			},
		},

		toggle_logo_quick_screen: {
			name: 'Toggle Logo Quick Screen',
			options: [],
			callback: async () => {
				if (QuickScreenKind.Logo == self.proclaimAPI.status.quickScreenKind) {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowLastSlide })
				} else {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowLogoQuickScreen })
				}
			},
		},

		toggle_no_text_quick_screen: {
			name: 'Toggle No Text Quick Screen',
			options: [],
			callback: async () => {
				if (QuickScreenKind.NoText == self.proclaimAPI.status.quickScreenKind) {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowText })
				} else {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowNoTextQuickScreen })
				}
			},
		},

		show_custom_quick_screen: {
			name: 'Show Custom Quick Screen',
			options: [
				{
					id: 'num',
					type: 'number',
					label: 'Custom Quick Screen Number',
					default: 1,
					min: 1,
					max: CUSTOM_QUICK_SCREEN_COUNT,
				},
			],
			callback: async (event) => {
				await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowCustomQuickScreen, index: event.options.num })
			},
		},

		toggle_custom_quick_screen: {
			name: 'Toggle Custom Quick Screen',
			options: [
				{
					id: 'num',
					type: 'number',
					label: 'Custom Quick Screen Number',
					default: 1,
					min: 1,
					max: CUSTOM_QUICK_SCREEN_COUNT,
				},
			],
			callback: async (event) => {
				if (QuickScreenKind.Custom == self.proclaimAPI.status.quickScreenKind) {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowLastSlide })
				} else {
					await self.proclaimAPI.sendAppCommand({ command: AppCommand.ShowCustomQuickScreen, index: event.options.num })
				}
			},
		},

		toggle_video_playback: {
			name: 'Toggle Video Playback',
			options: [],
			callback: async () => {
				switch (self.proclaimAPI.status.mediaState) {
					case MediaState.Paused:
					case MediaState.Stopped:
						await self.proclaimAPI.sendAppCommand({ command: AppCommand.VideoPlay })
						break
					case MediaState.Playing:
						await self.proclaimAPI.sendAppCommand({ command: AppCommand.VideoPause })
						break
				}
			},
		},
	}

	// Add simple actions, using the list from refdata.js
	for (const action of SIMPLE_ACTIONS) {
		const id = action.name.split(' ').join('_').toLowerCase() as SimpleActionIds
		const name = action.name
		actions[id] = {
			name: name,
			callback: async () => {
				await self.proclaimAPI.sendAppCommand({ command: action.appCommand })
			},
			options: [],
		}
	}

	self.setActionDefinitions(actions as CompanionActionDefinitions<ActionsSchema>)
}
