import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "大地の器" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n自分の山札から基本エネルギーを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807556,
				tcgplayer: 632794,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
