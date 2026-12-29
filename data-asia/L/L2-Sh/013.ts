import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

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
			thirdParty: { cardmarket: 669115 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669115,
				tcgplayer: 611129,
			},
		},
	],
	rarity: "None",
}

export default card
