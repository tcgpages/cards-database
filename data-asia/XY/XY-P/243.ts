import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "魅惑のポフレ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手の手札を見て、その中のたねポケモンを好きなだけ選び、相手のベンチに出す。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602147,
				cardmarket: 553928,
			},
		},
	],
	rarity: "Promo",
}

export default card
