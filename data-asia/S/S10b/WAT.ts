import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "基本水エネルギー",
		'zh-tw': "基本水能量"
	},

	category: "Energy",
	energyType: "Normal",
	variants: [
		{
			type: "holo",
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card