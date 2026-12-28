import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "化石発掘員" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札またはトラッシュのどちらかを選ぶ。\nその中から、名前に「～の化石」とつくトレーナー、「～の化石」から進化する「1進化カード」、さらにその上の「2進化カード」のうち1枚を選び、相手プレイヤーに見せてから、手札に加える。\n山札を見たなら、山札を切る。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699109,
				tcgplayer: 605849,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699109 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699109 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 699109 },
		},
	],
	rarity: "Uncommon",
}

export default card
