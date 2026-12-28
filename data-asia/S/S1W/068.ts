import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ビート" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札から基本エネルギーを1枚選び、ベンチポケモンにつける。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568581 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
}

export default card
