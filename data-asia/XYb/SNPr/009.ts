import { Card } from "../../../interfaces"
import Set from "../SNPr"

const card: Card = {
	set: Set,
	name: { ja: "釣り人" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュから基本エネルギーを4枚選び、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563272,
				tcgplayer: 606547,
			},
		},
	],
	rarity: "None",
}

export default card
