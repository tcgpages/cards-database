import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "ネットボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札にある草タイプのたねポケモンまたは草エネルギーを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524915,
				tcgplayer: 596103,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
