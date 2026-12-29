import { Card } from "../../../interfaces"
import Set from "../XY5a"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563904,
				tcgplayer: 603701,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563904,
				tcgplayer: 603701,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
