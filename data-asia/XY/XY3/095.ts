import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ハーブエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは草ポケモンにしかつけられず、ついているかぎり草エネルギー1個ぶんとしてはたらく。\nこのカードを手札から草ポケモンにつけたとき、そのポケモンのHPを「30」回復する。\n（このカードが草ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564150,
				tcgplayer: 603479,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564150,
				tcgplayer: 603479,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
