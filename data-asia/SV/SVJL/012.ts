import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "ネストボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札からたねポケモンを1枚選び、ベンチに出す。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770879,
				tcgplayer: 588633,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
