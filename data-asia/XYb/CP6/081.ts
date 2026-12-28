import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ピジョットソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガピジョットEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562537,
				tcgplayer: 606143,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
