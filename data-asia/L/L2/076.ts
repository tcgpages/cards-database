import { Card } from "../../../interfaces"
import Set from "../L2"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669078,
				tcgplayer: 608870,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669078 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669078 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669078 },
		},
	],
	rarity: "Uncommon",
}

export default card
