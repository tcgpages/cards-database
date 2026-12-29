import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガサーナイトEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562611,
				tcgplayer: 603281,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562611 },
		},
	],
	rarity: "Uncommon",
}

export default card
