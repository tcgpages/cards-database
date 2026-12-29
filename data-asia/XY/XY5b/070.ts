import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ワンダーエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは妖ポケモンにしかつけられず、ついているかぎり妖エネルギー1個ぶんとしてはたらく。\nこのカードをつけている妖ポケモンは、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果はなくならない。）\n（このカードが妖ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563824,
				tcgplayer: 603803,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563824 },
		},
	],
	rarity: "Uncommon",
}

export default card
