import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "大地の器" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n自分の山札から基本エネルギーを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752276,
				tcgplayer: 588720,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
