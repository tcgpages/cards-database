import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンレンジャー" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーと、おたがいのポケモンにかかっているワザの効果は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562672,
				tcgplayer: 603238,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562672 },
		},
	],
	rarity: "Uncommon",
}

export default card
