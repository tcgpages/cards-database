import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "モーモーミルク" },
	illustrator: "Noriko Hotta",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選ぶ。コインを2回投げ、オモテが出るたび、そのポケモンのHPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670059,
				tcgplayer: 608301,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670059 },
		},
	],
	rarity: "Uncommon",
}

export default card
