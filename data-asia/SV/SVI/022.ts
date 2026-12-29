import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "パモ" },
	illustrator: "Natsumi Yoshida",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "手の 肉球が 放電器官。 後ろ脚で ようやく 立ち上がると 手のひらから 電撃を 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねらってスパーク" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761042,
				tcgplayer: 593384,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [921],
}

export default card
