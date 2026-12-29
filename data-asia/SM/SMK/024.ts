import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "タケシのガッツ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュにあるポケモンと基本エネルギーを合計6枚、相手に見せてから、山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564798,
				tcgplayer: 596592,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
