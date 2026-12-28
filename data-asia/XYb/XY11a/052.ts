import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ハガネールソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガハガネールEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562670,
				tcgplayer: 603255,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562670 },
		},
	],
	rarity: "Uncommon",
}

export default card
