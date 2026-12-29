import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "マンタイン" },
	illustrator: "DemizuPosuka",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "悠然と 海を 泳ぐうちに 食べ残しを ねらった テッポウオが ヒレに くっつくが 気にしていない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやしのなみ" },
			cost: ["Water"],
			effect: { ja: "自分の手札を好きなだけトラッシュし、トラッシュした枚数×10ダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "ひきしお" },
			damage: "90-",
			cost: ["Water", "Water", "Water"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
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
				cardmarket: 562573,
				tcgplayer: 603294,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562573 },
		},
	],
	rarity: "Common",
	dexId: [226],
}

export default card
