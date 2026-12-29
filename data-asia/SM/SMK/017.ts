import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "ネストボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札にあるたねポケモンを1枚、ベンチに出す。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564791,
				tcgplayer: 596585,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
