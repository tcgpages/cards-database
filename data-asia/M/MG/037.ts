import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "メイのはげまし" },
	illustrator: "Atsushi Furusawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、自分のサイドの残り枚数が、相手のサイドの残り枚数より多いときにしか使えない。\n\n\n\n自分のトラッシュから基本エネルギーを2枚まで選び、自分の2進化ポケモン1匹につける。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732927 },
		},
	],
	regulationMark: "J",
	rarity: "None",
}

export default card
