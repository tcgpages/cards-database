import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー循環装置" },
	illustrator: "Zu-Ka",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のトラッシュから基本エネルギーを1枚選び出し、相手プレイヤーに見せてから、手札に加える。\nまたは、自分のトラッシュから基本エネルギーを3枚選び出し、相手プレイヤーに見せてから、自分の山札にもどし、その山札を切る。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765757 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765757 },
		},
	],
	rarity: "Uncommon",
}

export default card
