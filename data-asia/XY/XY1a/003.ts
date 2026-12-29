import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "バルビート" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "夜になると お尻を 光らせ 仲間と 会話する。 イルミーゼの 出す 甘い 香りが 大好き。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さそうひかり" },
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "シグナルビーム" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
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
				cardmarket: 564493,
				tcgplayer: 603081,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564493,
				tcgplayer: 603081,
			},
		},
	],
	rarity: "Common",
	dexId: [313],
}

export default card
