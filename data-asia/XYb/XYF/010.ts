import { Card } from "../../../interfaces"
import Set from "../XYF"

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
				cardmarket: 563246,
				tcgplayer: 605359,
			},
		},
	],
	rarity: "None",
}

export default card
