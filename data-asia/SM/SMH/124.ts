import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンブリーダー" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。その後、自分のバトルポケモンのHPを「20」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565002,
				tcgplayer: 599341,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
