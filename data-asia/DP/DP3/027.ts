import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "こうらに とじこもり みを まもる。 あいての すきを みのがさず みずを ふきだして はんげきする。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "あわ" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "アクアテール" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分の水エネルギーの数ぶんコインを投げ、オモテ×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698795,
				tcgplayer: 605979,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698795,
				tcgplayer: 605979,
			},
		},
	],
	rarity: "Common",
	dexId: [7],
}

export default card
