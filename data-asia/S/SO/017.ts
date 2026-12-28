import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについている基本エネルギーを1個選び、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681844,
				tcgplayer: 593992,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
