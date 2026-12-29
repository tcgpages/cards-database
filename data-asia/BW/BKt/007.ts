import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "モグリュー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "両手の ツメを 重ね合わせて 体を 高速 回転させると 猛スピードで 地中を 進む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どろかけ" },
			damage: 40,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605019,
				cardmarket: 569822,
			},
		},
	],
	rarity: "None",
	dexId: [529],
}

export default card
