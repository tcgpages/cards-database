import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "釣り人" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分のトラッシュの基本エネルギーを4枚、相手に見せてから、手札に加える。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 670060 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670060 },
		},
	],
	rarity: "Uncommon",
}

export default card
