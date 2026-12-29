import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ギルガルド" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "歴代の 王が 連れていた。 霊力で 人や ポケモンの 心を 操り 従わせる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニダンギル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "バトルスイッチ" },
			effect: {
				ja: "自分の手札から「ギルガルド」を1枚選び、このカードと入れ替える（ついているカード・ダメカン・特殊状態・効果などは、すべて引きつぐ）。この特性は、自分の番に1回使える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "バスタースイング" },
			damage: 120,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564467,
				tcgplayer: 603143,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564467,
				tcgplayer: 603143,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [681],
}

export default card
