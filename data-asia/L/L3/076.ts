import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ジャンクアーム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札を2枚トラッシュし、トラッシュの「グッズ」を1枚、相手に見せてから、手札に加える。\nこのカードの効果で、トラッシュの「ジャンクアーム」は選べない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668861,
				tcgplayer: 608452,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668861 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668861 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668861 },
		},
	],
	rarity: "Uncommon",
}

export default card
