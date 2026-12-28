import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Amelicart",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "大気の 毒素を 分解して 荒れた 大地を 一瞬のうちに 花畑にする 力を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネリフレクト" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 801348 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [492],
}

export default card
