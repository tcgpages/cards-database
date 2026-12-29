import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "博士の研究（ナナカマド博士）" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681853,
				tcgplayer: 593997,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
