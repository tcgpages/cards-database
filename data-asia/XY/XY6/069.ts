import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "げんきのかけら" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからたねポケモンを1枚選び、ベンチに出す。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563678,
				tcgplayer: 603858,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563678 },
		},
	],
	rarity: "Uncommon",
}

export default card
