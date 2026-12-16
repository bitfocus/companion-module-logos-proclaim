import { Regex, type SomeCompanionConfigField } from '@companion-module/base'

export type ModuleConfig = {
	ip: string
	password?: string // Only when upgrading from 1.0.x or 1.1.x which had the key in config - will be moved to secrets
	findByName?: boolean // Added in 2.0.x
	basicPresets?: boolean // Added in 2.0.x
}

export type ModuleSecrets = {
	password: string
}

/**
 * Configuration fields for the module
 */
export function GetConfigFields(): SomeCompanionConfigField[] {
	return [
		{
			type: 'static-text',
			id: 'intro',
			label: 'Configuration Help',
			value: `<p>First ensure that Proclaim's "Local Server" is enabled (see <b>Settings > Remote</b>).</p>
            <p>If you are running Proclaim and Companion on different computers, you must also note the Proclaim
            computer's IP address, and set a Network Control Password in <b>Settings > Remote</b>.</p>
            <p>Then enter the IP address and password below.</p>
            <p>See the Help for this module for further details.</p>`,
			width: 12,
		},
		{
			type: 'textinput',
			id: 'ip',
			label: 'Proclaim computer IP address',
			width: 6,
			regex: Regex.IP,
			default: '127.0.0.1',
			//required: true,
		},
		{
			type: 'secret-text',
			id: 'password',
			label: 'Password',
			width: 6,
			isVisibleExpression: "$(options:ip) !== '127.0.0.1'",
			//required: true,
		},
		{
			type: 'static-text',
			id: 'findByNameLabel',
			label: '"Service Item" and "Service Item Group" presets',
			value:
				'There are two ways that the "Service Item" and "Service Item Group" preset buttons can work.\n\n' +
				'By default, they will find the exact item or group that you select. The button will always take you to exactly where you selected, but with the disadvantage that you will need to recreate the button next week, when you are using a different service in Proclaim, and your item has a different unique ID.\n\n' +
				'Alternatively, enable the option below and it will find the item or group by name. This could be useful if you want a button that always takes you to the "Sermon" item or group, for example, every week. The disadvantage of this is that, if your service has more than one item or group with the same name, the button will always just jump to the first of these.',
			width: 12,
		},
		{
			type: 'checkbox',
			id: 'findByName',
			label: 'Find items and groups by name',
			default: false,
			width: 12,
		},
		{
			type: 'static-text',
			id: 'presetStyleLabel',
			label: 'Preset Style',
			value:
				'Version 2.x of this module introduces more colourful presets. Select below to revert to the old, white-on-black style from version 1.x',
			width: 12,
		},
		{
			type: 'checkbox',
			id: 'basicPresets',
			label: 'Use basic preset styles',
			default: false,
			width: 12,
		},
	]
}
