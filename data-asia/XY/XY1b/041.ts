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
			name: { ja: "キングシールド" },
			damage: 50,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンはワザのダメージを受けない。次の自分の番、このポケモンは「キングシールド」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564468,
				tcgplayer: 603142,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564468,
				tcgplayer: 603142,
			},
		},
	],
	rarity: "Rare",
	dexId: [681],
}

export default card
