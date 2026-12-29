import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "トロピカルタイダルウェーブ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "コインを1回投げオモテなら、相手の場に出ている「グッズ」「スタジアム」を、すべてトラッシュ。\nウラなら、自分の場に出ている「グッズ」「スタジアム」を、すべてトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["worlds-2010"],
		},
	],
	rarity: "Promo",
}

export default card
