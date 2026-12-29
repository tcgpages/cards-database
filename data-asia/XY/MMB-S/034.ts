import { Card } from "../../../interfaces"
import Set from "../MMB-S"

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
				cardmarket: 792367,
				tcgplayer: 606436,
			},
		},
	],
	rarity: "None",
}

export default card
