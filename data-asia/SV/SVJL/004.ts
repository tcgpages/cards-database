import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "美しく 燃えあがる 翼で 山道を 照らし 遭難者を 助けたと 言い伝えられている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "フレアフロート" },
			effect: { ja: "このポケモンに炎エネルギーがついているなら、このポケモンのにげるためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "えんじょうひこう" },
			cost: ["Fire", "Fire", "Fire"],
			effect: { ja: "このポケモンについている炎エネルギーを2個トラッシュし、相手のベンチポケモン1匹に、120ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770848,
				tcgplayer: 588623,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [146],
}

export default card
