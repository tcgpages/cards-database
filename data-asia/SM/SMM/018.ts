import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "プレシャスボール" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札にある「ポケモンGX」を1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564681,
				tcgplayer: 596349,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
