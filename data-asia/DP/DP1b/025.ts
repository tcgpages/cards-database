import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザルLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ゴウカザル" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "バーニングヘッド" },
			effect: {
				ja: "自分の番に1回使える。自分の山札のカードを上から3枚見て、どれか1枚を手札に加える。その後、残りの2枚をトラッシュ。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "だいえんじょう" },
			damage: 150,
			cost: ["Fire", "Fire"],
			effect: { ja: "自分のトラッシュの炎エネルギーを8枚、相手プレイヤーに見せてから、山札にもどす。その後、山札を切る。（炎エネルギーを8枚もどせないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Rare Holo LV.X",
	dexId: [392],
}

export default card
