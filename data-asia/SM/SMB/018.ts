import { Card } from "../../../interfaces"
import Set from "../SMB"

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
			thirdParty: { cardmarket: 565152 },
		},
	],
	rarity: "None",
}

export default card
