import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ボロのパソコン" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを2回投げ、すべてオモテなら、自分のトラッシュから好きなカードを1枚選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570339 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
