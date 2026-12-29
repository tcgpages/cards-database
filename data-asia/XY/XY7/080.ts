import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "フラッシュエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは雷ポケモンにしかつけられず、ついているかぎり雷エネルギー1個ぶんとしてはたらく。\nこのカードをつけている雷ポケモンの弱点は、すべてなくなる。\n（このカードが雷ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563592,
				tcgplayer: 603920,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563592,
				tcgplayer: 603920,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
