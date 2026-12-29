import { Card } from "../../../interfaces"
import Set from "../KK"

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
				tcgplayer: 604718,
				cardmarket: 567504,
			},
		},
	],
	rarity: "None",
}

export default card
