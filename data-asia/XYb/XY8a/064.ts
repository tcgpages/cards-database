import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "アズサ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から、たねポケモンの「ポケモンEX」を1枚、またはたねポケモン（「ポケモンEX」をのぞく）を3枚まで選び、ベンチに出す。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563382 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563382 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
