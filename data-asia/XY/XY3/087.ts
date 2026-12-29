import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "輝くガウン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、特殊状態にならない。（受けている特殊状態は、すべて回復する。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564142,
				tcgplayer: 603528,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564142 },
		},
	],
	rarity: "Uncommon",
}

export default card
