import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "スカル団のしたっぱ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手の手札を見て、その中にあるエネルギーを、2枚トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565207 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
