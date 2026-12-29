import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーパッチ" },
	illustrator: "Kent Kanetsuna",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のトラッシュの基本エネルギーを1枚、自分のポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678423 },
		},
	],
	rarity: "None",
}

export default card
