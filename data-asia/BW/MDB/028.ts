import { Card } from "../../../interfaces"
import Set from "../MDB"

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
			thirdParty: {
				tcgplayer: 604819,
				cardmarket: 568226,
			},
		},
	],
	rarity: "None",
}

export default card
