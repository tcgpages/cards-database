import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "バトルコンプレッサー（フレア団ギア）" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から好きなカードを3枚まで選び、トラッシュする。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565029 },
		},
	],
	rarity: "None",
}

export default card
