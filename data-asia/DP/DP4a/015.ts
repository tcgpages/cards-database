import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "オムナイト" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "げんだいの すぐれた かがくりょくで かせきから ふっかつした ポケモン。 こだいの うみを およいでいた。" },
	stage: "Stage1",
	evolveFrom: { ja: "かいの化石" },
	level: 37,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "よびおこす" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、自分のトラッシュから、「かいの化石」「こうらの化石」「ひみつのコハク」のうち1枚を選び、自分のベンチに出す。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "オーバーウェーブ" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698675,
				tcgplayer: 606779,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698675,
				tcgplayer: 606779,
			},
		},
	],
	rarity: "Common",
	dexId: [138],
}

export default card
