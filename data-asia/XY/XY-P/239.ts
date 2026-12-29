import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ブラックキュレム" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "強力な 冷凍エネルギーを 体内で 作り出すが 漏れ出した 冷気で 体が 凍っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイスウイング" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "フロストサンダー" },
			damage: 120,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに雷エネルギーがついているなら、相手のベンチポケモン全員にも、それぞれ20ダメージ。[ベンチは弱点・抵抗力の計算をしない。]" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602143,
				cardmarket: 553908,
			},
		},
	],
	rarity: "Promo",
	dexId: [646],
}

export default card
