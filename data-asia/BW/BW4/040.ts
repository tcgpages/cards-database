import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "モグリュー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "両手の ツメを 重ね合わせて 体を 高速 回転させると 猛スピードで 地中を 進む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569273,
				tcgplayer: 601373,
			},
		},
	],
	rarity: "Common",
	dexId: [529],
}

export default card
