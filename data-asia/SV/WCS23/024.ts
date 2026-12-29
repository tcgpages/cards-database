import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "ジニア" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から進化ポケモンを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723893,
				tcgplayer: 593348,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
