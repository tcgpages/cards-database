import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バトルタワー" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーが、手札から「ポケモンのカード」を出してポケモンをレベルアップさせるたび、そのポケモンのダメージカウンターを4個とる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677645,
				tcgplayer: 607442,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677645,
				tcgplayer: 607442,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
