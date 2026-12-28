import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー循環装置" },
	illustrator: "Zu-Ka",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のトラッシュにある基本エネルギーを1枚、相手に見せてから、手札に加える。または、自分のトラッシュにある基本エネルギーを3枚、相手に見せてから、山札にもどして切る。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564819,
				tcgplayer: 596616,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
