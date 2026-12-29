import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "マスカーニャex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Grass"],

	description: { ja: "敵の 意識を 巧みに そらし 花粉が 詰まった 花爆弾を いつの間にか 取りつけ 爆破する。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニャローテ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "マジカルバレット" },
			damage: 120,
			cost: ["Grass", "Grass"],
			effect: { ja: "ダメカンがのっている相手のベンチポケモン1匹にも、120ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 709145 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [908],
}

export default card
