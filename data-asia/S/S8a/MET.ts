import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "基本鋼エネルギー",
		'zh-tw': "基本鋼能量"
	},

	category: "Energy",
	energyType: "Normal",
	rarity: "None",

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 577403, tcgplayer: 571830 }
		}
	]
}

export default card
