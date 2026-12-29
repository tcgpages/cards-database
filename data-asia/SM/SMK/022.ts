import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "カスミのやる気" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札を1枚トラッシュする。その後、自分の山札を上から8枚見て、その中にある好きなカードを1枚、手札に加える。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564796,
				tcgplayer: 596590,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
