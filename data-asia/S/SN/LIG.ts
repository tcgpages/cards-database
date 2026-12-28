import { Card } from "../../../interfaces"
import Set from "../SN"

const card: Card = {
	set: Set,

	name: {
		ja: "基本雷エネルギー",
		'zh-tw': "基本雷能量"
	},

	category: "Energy",
	energyType: "Normal",
	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 606648 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card