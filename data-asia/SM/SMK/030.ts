import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "タケシのニビシティジム" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの「イワークGX」が、相手のポケモンから受けるワザのダメージは「-40」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564804,
				tcgplayer: 596598,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
