import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "エコアーム" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「ポケモンのどうぐ」を3枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563581,
				tcgplayer: 603913,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563581 },
		},
	],
	rarity: "Uncommon",
}

export default card
