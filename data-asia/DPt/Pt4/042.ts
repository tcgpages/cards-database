import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴースト" },
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "のろい" },
			effect: { ja: "自分の番に1回使える。相手のポケモンのダメージカウンターを1個選び、相手の別のポケモンにのせ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "シャドースキップ" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676175 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676175 },
		},
	],
	rarity: "Rare",
	dexId: [94],
}

export default card
