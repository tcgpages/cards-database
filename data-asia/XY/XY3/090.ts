import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "コルニ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から闘ポケモンとグッズをそれぞれ1枚ずつ選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564145,
				tcgplayer: 603487,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564145,
				tcgplayer: 603487,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
