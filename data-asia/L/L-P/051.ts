import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "レジェンドボックス" },
	illustrator: "Shizurow",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の山札を上から10枚オモテにする。\nオモテにしたカードの中にポケモンの組み合わせがあるなら、1組をベンチに出し、その中のエネルギーをすべて、そのポケモンにつける。残りのカードは山札にもどし、山札を切る。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608590,
				cardmarket: 566191,
			},
		},
	],
	rarity: "Promo",
}

export default card
