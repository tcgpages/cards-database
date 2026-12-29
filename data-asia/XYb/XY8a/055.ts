import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "オニゴーリソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガオニゴーリEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563373,
				tcgplayer: 604017,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563373 },
		},
	],
	rarity: "Uncommon",
}

export default card
