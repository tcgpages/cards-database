import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ちからのハチマキ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564547,
				tcgplayer: 603135,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564547 },
		},
	],
	rarity: "Uncommon",
}

export default card
