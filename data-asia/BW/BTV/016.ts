import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "げんきのかけら" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからたねポケモンを1枚選び、ベンチに出す。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604671 },
		},
	],
	rarity: "None",
}

export default card
