import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "オトシドリ" },
	illustrator: "Gemi",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "胸元の 袋で エサを 包み 巣に 持ち帰る。 大きな 音の するものを 落として 喜ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドロップショット" },
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュし、相手のポケモン1匹に、120ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801323,
				tcgplayer: 630234,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [962],
}

export default card
