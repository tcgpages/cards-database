import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ヘッドノイザー（フレア団ハイパーギア）" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このポケモンのどうぐは、相手のポケモンEXにつけて使う。ポケモン1匹につき1枚だけつけられ、つけたままにする。\nこのカードをつけているポケモンが使うワザに必要なエネルギーは、無エネルギー1個ぶん多くなる。\n［このカードがポケモンからはがれたら、このカードを持ち主のトラッシュにおく。］",
	},

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564041,
				tcgplayer: 603581,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564041,
				tcgplayer: 603581,
			},
		},
	],
	rarity: "Rare",
}

export default card
