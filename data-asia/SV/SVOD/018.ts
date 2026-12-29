import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "いしのどうくつ" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの「ダイゴのポケモン」全員が、相手のポケモンから受けるワザのダメージは「-30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812477,
				tcgplayer: 619291,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
