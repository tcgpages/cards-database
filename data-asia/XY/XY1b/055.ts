import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "はかせのてがみ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から基本エネルギーを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564482,
				tcgplayer: 603181,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564482 },
		},
	],
	rarity: "Uncommon",
}

export default card
