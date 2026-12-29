import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "ポッタイシ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "どの ポッタイシも じぶんが いちばん えらいと かんがえるため むれを つくることは ふかのうだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッチャマ" },
	level: 25,

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 30,
			cost: ["Water"],
		},
		{
			name: { ja: "バブルこうせん" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678474,
				tcgplayer: 609056,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678474,
				tcgplayer: 609056,
			},
		},
	],
	rarity: "None",
	dexId: [394],
}

export default card
