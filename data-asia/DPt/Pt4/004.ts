import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "モンジャラ" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "モジャヒール" },
			effect: { ja: "自分の番に1回使える。コインを1回投げオモテなら、自分のポケモン1匹から、ダメージカウンターを4個とる。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "だいせいちょう" },
			cost: ["Grass"],
			effect: { ja: "自分のトラッシュの草エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676137 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676137 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [465],
}

export default card
