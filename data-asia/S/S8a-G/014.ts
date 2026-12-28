import { Card } from "../../../interfaces"
import Set from "../S8a-G"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンごっこ" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 647452 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
