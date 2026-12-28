import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "改造ハンマー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のポケモンについている特殊エネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562780,
				tcgplayer: 605598,
			},
		},
	],
	rarity: "None",
}

export default card
