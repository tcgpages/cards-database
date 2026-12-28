import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンごっこ" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482269,
				tcgplayer: 595022,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
