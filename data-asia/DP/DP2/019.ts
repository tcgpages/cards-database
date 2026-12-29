import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "9ほんの しっぽには しんぴてきな ちからが やどっていると つたわる。 1000ねん いきつづけるらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },
	level: 37,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "いろばけ" },
			effect: {
				ja: "自分の番に1回使える。相手のポケモンを1匹選ぶ。この番の終わりまで、このポケモンのタイプは、選んだポケモンのタイプと同じになる（選んだポケモンが複数のタイプを持っているなら、複数のタイプになる）。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "だいもんじ" },
			damage: 60,
			cost: ["Fire", "Fire"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュ。" },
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
				cardmarket: 699013,
				tcgplayer: 605835,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699013,
				tcgplayer: 605835,
			},
		},
	],
	rarity: "Rare",
	dexId: [38],
}

export default card
