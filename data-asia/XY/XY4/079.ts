import { Card } from "../../../interfaces"
import Set from "../XY4"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564037,
				tcgplayer: 603548,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564037 },
		},
	],
	rarity: "Uncommon",
}

export default card
