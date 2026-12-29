import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "シールドエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは鋼ポケモンにしかつけられず、ついているかぎり鋼エネルギー1個ぶんとしてはたらく。\nこのカードをつけている鋼ポケモンが、相手のポケモンから受けるワザのダメージは「-10」される。\n（このカードが鋼ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792387,
				tcgplayer: 606485,
			},
		},
	],
	rarity: "None",
}

export default card
