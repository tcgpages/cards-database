import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "高速で 羽を 羽ばたかせると 衝撃波が 発生して まわりの 窓ガラスが 割れていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さぐる" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "スピードひこう" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562565,
				tcgplayer: 603317,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562565 },
		},
	],
	rarity: "Common",
	dexId: [193],
}

export default card
