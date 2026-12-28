import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "基本超エネルギー",
		'zh-tw': "基本【超】能量"
	},

	category: "Energy",
	energyType: "Normal",
	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 588139 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card