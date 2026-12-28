import { Card } from "../../../interfaces"
import Set from "../XYA"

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
				cardmarket: 564293,
				tcgplayer: 605082,
			},
		},
	],
	rarity: "None",
}

export default card
