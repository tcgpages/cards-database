import { Card } from "../../../interfaces"
import Set from "../XYA"

const card: Card = {
	set: Set,
	name: { ja: "フラダリ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564300,
				tcgplayer: 605094,
			},
		},
	],
	rarity: "None",
}

export default card
