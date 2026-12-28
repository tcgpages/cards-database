import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ポケギア3.0" },
	illustrator: "Noriko Hotta",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見て、その中の「サポーター」を1枚、相手に見せてから、手札に加える。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670057,
				tcgplayer: 608299,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670057 },
		},
	],
	rarity: "Uncommon",
}

export default card
