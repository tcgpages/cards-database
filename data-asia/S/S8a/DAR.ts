import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "基本悪エネルギー",
		'zh-tw': "基本惡能量"
	},

	category: "Energy",
	energyType: "Normal",
	rarity: "None",

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 577402, tcgplayer: 571829 }
		}
	]
}

export default card
