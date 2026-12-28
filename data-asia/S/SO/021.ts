import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681848,
				tcgplayer: 593990,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
