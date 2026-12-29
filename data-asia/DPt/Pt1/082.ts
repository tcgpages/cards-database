import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団の発明G-103 パワースプレー" },
	illustrator: "Yusuke Ishikawa",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、相手の番に、相手のポケモンがポケパワーを使うとき、使える。そのポケパワーの効果をなくす（そのパワーは使ったことになる）。\n自分の場にいるSPポケモンが2匹以下なら、このカードは使えない。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678682,
				tcgplayer: 607108,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678682,
				tcgplayer: 607108,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
