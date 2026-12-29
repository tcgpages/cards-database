import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "退化スプレー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "進化している自分のポケモンを1匹選び、そのポケモンの上から「進化カード」を1枚はがして退化させる。はがしたカードは、手札にもどす。［退化したポケモンは、その番に進化できない。］",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563009,
				tcgplayer: 602951,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563009 },
		},
	],
	rarity: "Uncommon",
}

export default card
