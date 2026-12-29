import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "より すぐれた ポケモンに するため プログラムを ついかしたが なぜか おかしな こうどうを はじめた。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポリゴン2" },
	level: 54,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "テクスチャー" },
			effect: {
				ja: "自分の番に1回使える。自分の手札の基本エネルギーを1枚トラッシュ。この番の終わりまで、このポケモンのタイプは、トラッシュした基本エネルギーと同じになる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "トライアタック" },
			damage: "40×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698709,
				tcgplayer: 606782,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698709,
				tcgplayer: 606782,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [474],
}

export default card
