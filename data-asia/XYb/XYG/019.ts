import { Card } from "../../../interfaces"
import Set from "../XYG"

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
			thirdParty: {
				cardmarket: 562941,
				tcgplayer: 605394,
			},
		},
	],
	rarity: "None",
}

export default card
