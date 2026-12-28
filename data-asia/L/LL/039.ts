import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "探究者" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分のベンチポケモン1匹と、ついているすべてのカードを、手札にもどす。手札にもどすのは自分から。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668973,
				tcgplayer: 608658,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
