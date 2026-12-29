import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについている基本エネルギーを1個選び、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524850,
				tcgplayer: 596093,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
