import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "思い出のみ" },
	illustrator: "Shizurow",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、進化前に持っていたワザを使える（ワザエネルギーが、そのポケモンについていないなら、使えない）。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678690,
				tcgplayer: 607101,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678690,
				tcgplayer: 607101,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
