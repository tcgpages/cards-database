import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "バトルコンプレッサー（フレア団ギア）" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から好きなカードを3枚まで選び、トラッシュする。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 562783 },
		},
	],
	rarity: "None",
}

export default card
