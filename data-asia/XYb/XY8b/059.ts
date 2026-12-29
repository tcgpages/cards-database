import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "バーニングエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは炎ポケモンにしかつけられず、ついているかぎり炎エネルギー1個ぶんとしてはたらく。\nこのカードをつけている炎ポケモンのワザで、このカードがトラッシュされたなら、ダメージや効果のあと、もとのポケモンにつけなおす。\n（このカードが炎ポケモン以外についているなら、トラッシュする。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563442,
				tcgplayer: 604066,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563442,
				tcgplayer: 604066,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
