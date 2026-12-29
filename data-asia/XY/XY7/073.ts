import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ジュカインソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガジュカインEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563585,
				tcgplayer: 603976,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563585 },
		},
	],
	rarity: "Uncommon",
}

export default card
