import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンセンターのお姉さん" },
	illustrator: "Maiko Fujiwara",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のポケモンを1匹選び、そのポケモンのHPを「60」回復し、特殊状態もすべて回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563101,
				tcgplayer: 605244,
			},
		},
	],
	rarity: "None",
}

export default card
