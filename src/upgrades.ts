import type {
	CompanionStaticUpgradeProps,
	CompanionStaticUpgradeResult,
	CompanionStaticUpgradeScript,
	CompanionUpgradeContext,
} from '@companion-module/base'
import type { ModuleConfig, ModuleSecrets } from './config.js'

export const UpgradeScripts: CompanionStaticUpgradeScript<ModuleConfig, ModuleSecrets>[] = [
	/*
	 * Place your upgrade scripts here
	 * Remember that once it has been added it cannot be removed!
	 */
	function (
		context: CompanionUpgradeContext<ModuleConfig>,
		_props: CompanionStaticUpgradeProps<ModuleConfig, ModuleSecrets>,
	): CompanionStaticUpgradeResult<ModuleConfig, ModuleSecrets> {
		// Version 1.2.x - Move password from config to secrets
		return {
			updatedConfig: {
				ip: context.currentConfig.ip,
				// Password will be removed - moving to secrets
			},
			updatedSecrets: {
				password: context.currentConfig.password?.toString() || '',
			},
			updatedActions: [],
			updatedFeedbacks: [],
		}
	},

	function (
		_context: CompanionUpgradeContext<ModuleConfig>,
		props: CompanionStaticUpgradeProps<ModuleConfig, ModuleSecrets>,
	): CompanionStaticUpgradeResult<ModuleConfig, ModuleSecrets> {
		// Version 2.0.x
		const result: CompanionStaticUpgradeResult<ModuleConfig, ModuleSecrets> = {
			updatedConfig: null,
			updatedSecrets: null,
			updatedActions: [],
			updatedFeedbacks: [],
		}

		for (const action of props.actions) {
			if (action.actionId === 'go_to_song_part') {
				// go_to_song_part option values have changed in 2.0.x and need to be updated
				if (!action.options.song_part?.isExpression) {
					if (action.options.song_part?.value == 3) {
						// Pre-chorus
						action.options.song_part.value = 1
					} else if (action.options.song_part?.value == 1) {
						// Chorus
						action.options.song_part.value = 2
					} else if (action.options.song_part?.value == 2) {
						// Bridge
						action.options.song_part.value = 3
					}
				}
				result.updatedActions.push(action)
			}
		}

		return result
	},
]
