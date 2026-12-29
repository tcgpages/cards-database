import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "ぼうずの修行" },
	illustrator: "Masakazu Fukuda",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札を上から5枚見て、その中の2枚を手札に加える。残りのカードはトラッシュ。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669118 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669118 },
		},
	],
	rarity: "None",
}

export default card
