import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ダイブボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から水ポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563816,
				tcgplayer: 603739,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563816,
				tcgplayer: 603739,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
