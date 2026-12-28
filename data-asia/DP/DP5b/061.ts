import { Card } from "../../../interfaces"
import Set from "../DP5b"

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
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698432 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698432 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698432 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698432 },
		},
	],
	rarity: "Uncommon",
}

export default card
