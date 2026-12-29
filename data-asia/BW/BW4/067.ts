import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "悪のツメ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている悪ポケモンが使うワザの、バトルポケモンへのダメージは「+20」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569300,
				tcgplayer: 601369,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
