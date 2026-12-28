import { Card } from "../../../interfaces"
import Set from "../L2"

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
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669075,
				tcgplayer: 608867,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669075 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669075 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669075 },
		},
	],
	rarity: "Uncommon",
}

export default card
