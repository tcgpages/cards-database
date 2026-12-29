import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "グラードンソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「ゲンシグラードンEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563898,
				tcgplayer: 603668,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563898 },
		},
	],
	rarity: "Uncommon",
}

export default card
