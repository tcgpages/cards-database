import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "冒険家の発見" },
	illustrator: "Taira Akitsu",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から「ポケモンV」を3枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564252,
				tcgplayer: 593926,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
