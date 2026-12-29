import { Card } from "../../../interfaces"
import Set from "../BKv"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 641915,
				cardmarket: 569811,
			},
		},
	],
	rarity: "None",
}

export default card
