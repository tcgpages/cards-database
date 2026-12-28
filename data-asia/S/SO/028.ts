import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ボスの指令（アカギ）" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681855,
				tcgplayer: 593998,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
