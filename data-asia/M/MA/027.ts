import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "カウンターゲイン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "自分のサイドの残り枚数が、相手のサイドの残り枚数より多いなら、このカードをつけているポケモンがワザを使うためのエネルギーは、無エネルギー1個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737264 },
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
