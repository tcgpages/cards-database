import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団の工作" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "コインを2回投げ、オモテの数×2枚ぶん、相手の山札を上からトラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563019 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563019 },
		},
	],
	rarity: "Uncommon",
}

export default card
