import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "せいなるはい" },
	illustrator: "PLANETA",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからポケモンを5枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564376,
				tcgplayer: 603397,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564376 },
		},
	],
	rarity: "Uncommon",
}

export default card
