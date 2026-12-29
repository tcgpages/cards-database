import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "サトシゲッコウガEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "しゅりけんらんぶ" },
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×20ダメージを、相手のポケモン1匹に与える。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ニンジャブレード" },
			damage: 130,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ニンジャブレード」が使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602194,
				cardmarket: 554168,
			},
		},
	],
	rarity: "Promo",
	dexId: [658],
}

export default card
