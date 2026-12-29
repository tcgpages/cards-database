import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "体内で 炎が 燃えているので 抱きしめると とても 温かい。 １０００度の 火の玉を 飛ばす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひのこ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563851,
				tcgplayer: 603711,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563851,
				tcgplayer: 603711,
			},
		},
	],
	rarity: "Common",
	dexId: [255],
}

export default card
