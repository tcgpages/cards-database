import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "レッドの挑戦" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n自分の山札にある好きなカードを1枚、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482309,
				tcgplayer: 595030,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
