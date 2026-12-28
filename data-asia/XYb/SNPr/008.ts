import { Card } from "../../../interfaces"
import Set from "../SNPr"

const card: Card = {
	set: Set,
	name: { ja: "レベルボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から、HPが「90」以下のポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563271,
				tcgplayer: 606548,
			},
		},
	],
	rarity: "None",
}

export default card
