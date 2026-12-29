import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "クラッシュハンマー" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手の場のポケモンについているエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482139,
				tcgplayer: 594996,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
