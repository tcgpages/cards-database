import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ナツメの暗示" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手の手札を見る。のぞむなら、その中からサポートを1枚選び、そのサポートの効果を、このカードの効果として使う。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 482254 },
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
