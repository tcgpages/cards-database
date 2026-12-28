import { Card } from "../../../interfaces"
import Set from "../XYB"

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
				cardmarket: 563949,
				tcgplayer: 605106,
			},
		},
	],
	rarity: "None",
}

export default card
