import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "こわいおねえさん" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "場に出ているスタジアムをトラッシュする。その後、相手は相手自身の手札を3枚選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565040 },
		},
	],
	rarity: "None",
}

export default card
