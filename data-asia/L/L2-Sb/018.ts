import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団の手口" },
	illustrator: "Takao Unno",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札からカードを2枚引く。その後、相手は手札を1枚トラッシュ。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669101 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669101 },
		},
	],
	rarity: "None",
}

export default card
