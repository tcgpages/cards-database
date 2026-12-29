import { Card } from "../../../interfaces"
import Set from "../DPt-P"

const card: Card = {
	set: Set,
	name: { ja: "トロピカルウインド" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "コインを1回投げる。\nオモテなら、おたがいのバトルポケモン全員のダメージカウンターを、それぞれ2個ずつとる。\nウラなら、おたがいのバトルポケモン全員を、それぞれねむりにする。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["worlds-2009"],
			thirdParty: { tcgplayer: 617355 },
		},
	],
	rarity: "Promo",
}

export default card
