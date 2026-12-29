import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "カブ" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を4枚引く。自分の場のポケモンがバトルポケモンだけなら、引く枚数は8枚になる。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570356 },
		},
	],
	regulationMark: "D",
	rarity: "Hyper rare",
}

export default card
