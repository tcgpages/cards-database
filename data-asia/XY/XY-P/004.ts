import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについている基本エネルギーを1個選び、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601909,
				cardmarket: 552514,
			},
		},
	],
	rarity: "Promo",
}

export default card
