import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "溶接工" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札にある炎エネルギーを2枚まで、自分のポケモン1匹につける。その後、自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 534037,
				tcgplayer: 596152,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
