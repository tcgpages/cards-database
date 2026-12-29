import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "バッドエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは悪ポケモンにしかつけられず、ついているかぎり悪エネルギー1個ぶんとしてはたらく。\nこのカードをつけている悪ポケモンが、バトル場で相手の「ポケモンEX」からワザのダメージを受けるたび、ワザを使った「ポケモンEX」にダメカンを2個のせる。\n（このカードが悪ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563593,
				tcgplayer: 603912,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563593,
				tcgplayer: 603912,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
