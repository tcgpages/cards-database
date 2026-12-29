import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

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
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
	],
	rarity: "None",
}

export default card
