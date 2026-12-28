import { Card } from "../../../interfaces"
import Set from "../BKR"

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
				tcgplayer: 604678,
				cardmarket: 569394,
			},
		},
	],
	rarity: "None",
}

export default card
