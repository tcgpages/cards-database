import { Card } from "../../../interfaces"
import Set from "../X30"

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
				cardmarket: 564421,
				tcgplayer: 606007,
			},
		},
	],
	rarity: "None",
}

export default card
