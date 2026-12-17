import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "基本闘エネルギー",
		'zh-tw': "基本鬥能量"
	},

	category: "Energy",
	energyType: "Normal",
	rarity: "None",

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 577401, tcgplayer: 571828 }
		}
	]
}

export default card
