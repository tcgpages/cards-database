import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ナギ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から無ポケモンを3枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563684,
				tcgplayer: 603891,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563684 },
		},
	],
	rarity: "Uncommon",
}

export default card
