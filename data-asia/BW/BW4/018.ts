import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "体の 細胞の 作りが 水の 分子に 似ているので 水に 溶けることも できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "だくりゅう" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "スパイラルドレイン" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569251,
				tcgplayer: 601427,
			},
		},
	],
	rarity: "Common",
	dexId: [134],
}

export default card
