import { Card } from "../../../interfaces"
import Set from "../S-P"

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
			thirdParty: {
				tcgplayer: 597510,
				cardmarket: 696015,
			},
		},
	],
	rarity: "Promo",
}

export default card
