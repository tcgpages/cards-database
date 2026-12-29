import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ツールストリップ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについている「ポケモンのどうぐ」を2枚まで選び、手札にもどす。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564138,
				tcgplayer: 603532,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564138 },
		},
	],
	rarity: "Uncommon",
}

export default card
