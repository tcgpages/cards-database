import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ブーストエナジー 古代" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている「古代」のポケモンは、最大HPが「＋60」され、そのポケモンは、特殊状態にならず、受けている特殊状態は、すべて回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752286,
				tcgplayer: 588730,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
