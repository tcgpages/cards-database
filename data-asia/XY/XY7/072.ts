import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ラッキーメット" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のワザのダメージを受けるたび、自分の山札を2枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563584,
				tcgplayer: 603943,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563584,
				tcgplayer: 603943,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
