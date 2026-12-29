import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "しんかのおこう" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から進化ポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523675,
				tcgplayer: 594298,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
