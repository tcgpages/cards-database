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
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563697,
				tcgplayer: 603892,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563697 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
