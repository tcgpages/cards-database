import { Card } from "../../../interfaces"
import Set from "../XY11b"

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
				cardmarket: 562613,
				tcgplayer: 603305,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562613 },
		},
	],
	rarity: "Uncommon",
}

export default card
