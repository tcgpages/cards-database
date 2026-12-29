import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ストロングエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは闘ポケモンにしかつけられず、ついているかぎり闘エネルギー1個ぶんとしてはたらく。\nこのカードをつけている闘ポケモンが使うワザの、相手のバトルポケモンへのダメージは、「+20」される。\n（このカードが闘ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564151,
				tcgplayer: 603529,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564151,
				tcgplayer: 603529,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
