import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ミステリーエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは超ポケモンにしかつけられず、ついているかぎり超エネルギー1個ぶんとしてはたらく。\nこのカードをつけている超ポケモンのにげるために必要なエネルギーは、2個ぶん少なくなる。\n（このカードが超ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564046,
				tcgplayer: 603613,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564046,
				tcgplayer: 603613,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
