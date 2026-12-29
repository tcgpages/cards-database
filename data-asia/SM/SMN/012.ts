import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564757,
				tcgplayer: 596530,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
