import { Card } from "../../../interfaces"
import Set from "../XYB"

const card: Card = {
	set: Set,
	name: { ja: "スチールシェルター" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの鋼ポケモン全員は、特殊状態にならない。（受けている特殊状態は、すべて回復する。）" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563956,
				tcgplayer: 605124,
			},
		},
	],
	rarity: "None",
}

export default card
