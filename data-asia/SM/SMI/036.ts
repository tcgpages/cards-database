import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "マキシ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札にある水エネルギーを2枚トラッシュしなければ使えない。\n自分の山札にある好きなカードを2枚まで、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564876,
				tcgplayer: 596706,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
