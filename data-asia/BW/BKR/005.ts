import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "人や ポケモンを 背中に 乗せて 海を 渡ることが 大好き。 人の 言葉を 理解できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "なみのり" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604690,
				cardmarket: 569387,
			},
		},
	],
	rarity: "None",
	dexId: [131],
}

export default card
