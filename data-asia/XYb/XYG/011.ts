import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562933,
				tcgplayer: 605387,
			},
		},
	],
	rarity: "None",
}

export default card
