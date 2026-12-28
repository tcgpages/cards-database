import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "チルタリスソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガチルタリスEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563016,
				tcgplayer: 602958,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563016 },
		},
	],
	rarity: "Uncommon",
}

export default card
