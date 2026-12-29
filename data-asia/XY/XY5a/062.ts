import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "リピートボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から、自分の場のポケモンと同じ名前のポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563896,
				tcgplayer: 603693,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563896 },
		},
	],
	rarity: "Uncommon",
}

export default card
