import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアスLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ガブリアス" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "りゅうのはどう" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンをレベルアップさせたとき、1回使える。コインを3回投げ、オモテの数ぶんのダメージカウンターを、相手のベンチポケモン全員に、それぞれのせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "そせい" },
			cost: [],
			effect: {
				ja: "自分のトラッシュから「ポケモン（ポケモンLV.Xはのぞく）」を1枚選び、「たねポケモン」としてベンチに出す。その後、のぞむなら、自分のトラッシュの基本エネルギーを3枚まで選び、そのポケモンにつけてよい。",
			},
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698716 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698716 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [445],
}

export default card
