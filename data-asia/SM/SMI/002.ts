import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "伝説の とりポケモンの １匹。 ファイヤーが 姿を 見せると 春が 訪れると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アシストヒーター" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "のぞむなら、自分の手札にある炎エネルギーを1枚、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "ほのおのつばさ" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564842,
				tcgplayer: 596672,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [146],
}

export default card
