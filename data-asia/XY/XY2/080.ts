import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "磁気嵐" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのポケモン全員の抵抗力は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564383,
				tcgplayer: 603373,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564383 },
		},
	],
	rarity: "Uncommon",
}

export default card
