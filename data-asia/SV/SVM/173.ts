import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マサキの転送" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を上から8枚見て、その中からポケモンを好きなだけ選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801416,
				tcgplayer: 630327,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
