import { Card } from "../../../interfaces"
import Set from "../MMB-S"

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
			type: "normal",
			thirdParty: { cardmarket: 792375 },
		},
	],
	rarity: "None",
}

export default card
