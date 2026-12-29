import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "Ayako Ozaki",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "白い 体毛は 特別な 脂で コーティングされているので 敵の 攻撃を 受け流すのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	attacks: [
		{
			name: { ja: "ともだちのわ" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモンの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732914 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [573],
}

export default card
