import { Card } from "../../../interfaces"
import Set from "../XY2"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564381,
				tcgplayer: 603386,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564381 },
		},
	],
	rarity: "Uncommon",
}

export default card
