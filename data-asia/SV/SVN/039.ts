import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ジャミングタワー" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのポケモン全員についている「ポケモンのどうぐ」の効果は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807581,
				tcgplayer: 676151,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
