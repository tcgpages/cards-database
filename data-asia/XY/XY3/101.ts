import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "化石研究員" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から「アマルス」または「チゴラス」を、合計2枚まで選び、ベンチに出す。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564156 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564156 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
