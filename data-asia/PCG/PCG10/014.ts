import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "たきつける" },
			effect: {
				ja: "このパワーは、自分の番に1回使うことができる。自分のトラッシュから炎エネルギーを1枚選び出し、自分のベンチポケモンにつける。このポケモンが特殊状態なら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ファイヤーストリーム" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュし、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765689 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765689 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [257],
}

export default card
