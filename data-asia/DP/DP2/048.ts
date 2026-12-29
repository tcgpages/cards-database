import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "もりの なかで なかまと くらす。 ほっぺたの りょうがわにある でんきぶくろに でんきを ためる。" },
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エレリサイクル" },
			effect: {
				ja: "このポケモンの進化前に「ピチュー」のカードがあるなら、自分の番に1回使える。自分のトラッシュの雷エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ビカビカ" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699042,
				tcgplayer: 605771,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699042,
				tcgplayer: 605771,
			},
		},
	],
	rarity: "Common",
	dexId: [25],
}

export default card
