import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "集団で 現れることもある。 猛スピードで 飛び回り おしりの 毒バリで 刺しまくる。" },
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },
	level: 32,

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "むれでさす" },
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、自分の場にいる｢スピアー｣の数×40ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562463,
				tcgplayer: 606073,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [15],
}

export default card
