import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ナギサシティジム" },
	illustrator: "Yusuke Ishikawa",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの雷ポケモン全員のワザは、相手のバトルポケモンの抵抗力に関係なく、ダメージを与える。おたがいの雷ポケモン全員の弱点は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678162,
				tcgplayer: 607218,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678162,
				tcgplayer: 607218,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
