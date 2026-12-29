import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ラプラスV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ウェーブバック" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札から水エネルギーを1枚選び、このポケモンにつける。その後、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "オーシャンループ" },
			damage: 210,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを2個選び、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568575 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
	dexId: [131],
}

export default card
