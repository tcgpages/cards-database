import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ソルガレオ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Metal"],

	description: { ja: "別世界に 棲むと いわれる。 全身から 激しい光を 放ち 闇夜も 真昼のように 照らすのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "コスモウム" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "メタルプロテクト" },
			effect: { ja: "このポケモンに鋼エネルギーがついているなら、このポケモンの弱点はなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ライジングダッシュ" },
			damage: 130,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598144,
				cardmarket: 468704,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [791],
}

export default card
