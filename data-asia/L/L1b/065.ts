import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ポケモン通信" },
	illustrator: "Takashi Yamaguchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札のポケモンを1枚、相手に見せてから、山札にもどす。もどした場合、自分の山札のポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670058,
				tcgplayer: 608300,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670058 },
		},
	],
	rarity: "Uncommon",
}

export default card
