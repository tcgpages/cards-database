import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "スーパーボール" },
	illustrator: "Nakaoka",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から、「たねポケモン（ポケモンexはのぞく）」を1枚選び出し、自分のベンチに出す。その後、その山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765760 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765760 },
		},
	],
	rarity: "Uncommon",
}

export default card
