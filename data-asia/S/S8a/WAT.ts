import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "基本水エネルギー",
		'zh-tw': "基本水能量"
	},

	category: "Energy",
	energyType: "Normal",
	rarity: "None",

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 577397, tcgplayer: 571825 }
		}
	]
}

export default card
