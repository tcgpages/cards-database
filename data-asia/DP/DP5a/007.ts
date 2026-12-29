import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "かおを うごかさずに ３６０ど すべてを みわたす めを もつので まうしろの えものも みのがさない。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "とんぼがえり" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698450,
				tcgplayer: 606946,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698450,
				tcgplayer: 606946,
			},
		},
	],
	rarity: "Common",
	dexId: [193],
}

export default card
