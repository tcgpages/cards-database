import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "破れた時空" },
	illustrator: "Kent Kanetsuna",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番に、その番に場に出たばかりのポケモンを進化させられる。（その番に進化したポケモンも進化させられる。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678695 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678695,
				tcgplayer: 607090,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
