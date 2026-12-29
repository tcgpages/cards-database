import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについている基本エネルギーを1個、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565189,
				tcgplayer: 597594,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
