import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "バトルレポーター" },
	illustrator: "Shin Nagasawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札が、相手の手札と同じ枚数になるように、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564146,
				tcgplayer: 603442,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564146 },
		},
	],
	rarity: "Uncommon",
}

export default card
