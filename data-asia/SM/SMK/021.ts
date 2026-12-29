import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "カスミの水さばき" },
	illustrator: "TOKIYA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の場のポケモンについている水エネルギーを好きなだけ選び、自分の「コダック」「タッツー」「ヒトデマン」「スターミーGX」「コイキング」「ギャラドス」「ラプラス」に好きなようにつけ替える。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564795,
				tcgplayer: 596589,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
