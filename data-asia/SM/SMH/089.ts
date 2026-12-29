import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "フラエッテ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "手入れの 行き届いた 花壇の 花が 咲くと 姿を 現して かれんな ダンスで 祝福する。" },
	stage: "Stage1",
	evolveFrom: { ja: "フラベベ" },

	attacks: [
		{
			name: { ja: "はなびらくるくる" },
			cost: ["Fairy"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564967,
				tcgplayer: 599305,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [670],
}

export default card
