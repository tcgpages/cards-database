import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "鋼鉄のフライパン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている鋼ポケモンは、相手のポケモンから受けるワザのダメージが「-30」され、弱点もなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524925,
				tcgplayer: 596100,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
