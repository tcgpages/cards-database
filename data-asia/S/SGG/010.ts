import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "しんかのおこう" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から進化ポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564247,
				tcgplayer: 593921,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
