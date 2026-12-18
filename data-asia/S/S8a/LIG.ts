import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "基本雷エネルギー",
		'zh-tw': "基本雷能量"
	},

	category: "Energy",
	energyType: "Normal",
	rarity: "None",

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 577398, tcgplayer: 571826 }
		}
	]
}

export default card
