import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "ブルーの探索" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の場に特性を持つポケモンがいるなら、使えない。\n自分の山札にあるトレーナーズを2枚まで、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524940,
				tcgplayer: 596105,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
