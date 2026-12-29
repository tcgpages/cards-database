import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーポーチ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけているポケモンが、相手のポケモンからワザのダメージを受けてきぜつしたとき、そのポケモンについていたすべての基本エネルギーを、トラッシュせずに手札にもどす。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563014,
				tcgplayer: 602956,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563014 },
		},
	],
	rarity: "Uncommon",
}

export default card
