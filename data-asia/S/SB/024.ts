import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "トリプル加速エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、進化ポケモンにしかつけられず、つけた番の終わりにトラッシュする。\nこのカードはポケモンについているかぎり無エネルギー3個ぶんとしてはたらく。\n（このカードが進化ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524960,
				tcgplayer: 596108,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
