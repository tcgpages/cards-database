import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "パルキアEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "アクアターボ" },
			damage: 40,
			cost: ["Water", "Water"],
			effect: { ja: "自分の山札から水エネルギーを2枚まで選び、ベンチポケモン1匹につける。そして山札を切る。" },
		},
		{
			name: { ja: "パールハリケーン" },
			damage: 120,
			cost: ["Water", "Water", "Water", "Water"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563243,
				tcgplayer: 605370,
			},
		},
	],
	rarity: "None",
	dexId: [484],
}

export default card
