import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ウエートレス" },
	illustrator: "Cona Nitanda",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を上から6枚見て、その中から基本エネルギーを1枚選び、自分のポケモンにつける。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 714050 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
}

export default card
