import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "基本水エネルギー",
		'zh-tw': "基本【水】能量"
	},

	category: "Energy",
	energyType: "Normal",
	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 588140 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card