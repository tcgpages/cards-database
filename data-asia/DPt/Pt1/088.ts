import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団の発明G-101 エナジーゲイン" },
	illustrator: "Makoto Imai",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけているポケモンのワザエネルギーは、それぞれ無エネルギー1個ぶんずつ少なくなる。\nこのカードは、SPポケモンにしかつけられない。SPポケモンについていないなら、このカードをトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678691 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678691,
				tcgplayer: 607107,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
