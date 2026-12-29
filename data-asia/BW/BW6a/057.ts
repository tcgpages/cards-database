import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "タチワキシティジム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのどくのポケモン全員は、ポケモンチェックのときにのせるどくのダメカンの数が、それぞれ2個ずつ多くなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568755,
				tcgplayer: 601609,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568755,
				tcgplayer: 601609,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
