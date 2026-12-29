import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "バンギラスソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガバンギラスEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563587,
				tcgplayer: 603984,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563587,
				tcgplayer: 603984,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
