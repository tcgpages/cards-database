import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812472,
				tcgplayer: 619286,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
