import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンセンターのお姉さん" },
	illustrator: "TOKIYA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のポケモン1匹のHPを「60」回復し、特殊状態もすべて回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564744,
				tcgplayer: 596473,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
