import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンセンターのお姉さん" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のポケモンを1匹選び、そのポケモンのHPを「60」回復し、特殊状態もすべて回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482274,
				tcgplayer: 595023,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
