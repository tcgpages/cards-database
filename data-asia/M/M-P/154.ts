import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Taiga Kasai",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "あらゆる ものが 出す 波動を 読みとることで １キロ先に いる 相手の 気持ちも 理解できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "はどうだん" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、60ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: { tcgplayer: 735434 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
	dexId: [448],
}

export default card
