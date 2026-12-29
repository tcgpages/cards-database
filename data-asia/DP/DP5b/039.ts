import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ノズパス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "はなが じしゃくに なっているので つねに ほっきょくの ほうがくに かおを むけている ポケモン。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "かくばる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "はなでつく" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分のベンチに「ダイノーズ」がいるなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698402,
				tcgplayer: 606988,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698402,
				tcgplayer: 606988,
			},
		},
	],
	rarity: "Common",
	dexId: [299],
}

export default card
