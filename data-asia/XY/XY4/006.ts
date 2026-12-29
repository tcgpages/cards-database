import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "クルマユ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "クルマユの 住む 森は 草木が よく 育つ。 クルマユが 落ち葉を 栄養分に 変えているのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "クルミル" },

	attacks: [
		{
			name: { ja: "まもる" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "どつく" },
			damage: 40,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563964,
				tcgplayer: 603626,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563964 },
		},
	],
	rarity: "Common",
	dexId: [541],
}

export default card
