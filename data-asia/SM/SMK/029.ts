import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "カスミのハナダシティジム" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの「スターミーGX」が使うワザの、相手のバトルポケモンへのダメージは「+40」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564803 },
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
