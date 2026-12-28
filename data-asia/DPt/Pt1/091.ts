import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団のアジト" },
	illustrator: "Ryota Saito",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーが、手札から「ポケモンのカード」を出してポケモンを進化させるたび、そのポケモンにダメージカウンターを2個のせる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678694,
				tcgplayer: 607096,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678694,
				tcgplayer: 607096,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
