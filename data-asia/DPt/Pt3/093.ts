import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "チャンピオンズルーム" },
	illustrator: "Yusuke Ishikawa",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのSPポケモン全員のにげるエネルギーは、それぞれ1個ぶんずつ少なくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677644,
				tcgplayer: 607444,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677644 },
		},
	],
	rarity: "Uncommon",
}

export default card
