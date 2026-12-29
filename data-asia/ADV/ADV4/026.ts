import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "カブトプスex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "カブト" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ハイドロカッター" },
			damage: "40×",
			cost: ["Colorless"],
		},
		{
			name: { ja: "スパイラルドレイン" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とりのぞく。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784228 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784228 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [141],
}

export default card
