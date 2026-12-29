import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "マナフィ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "どんな ポケモンとでも 心を 通い合わせる ことが できる 不思議な 能力を 持っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うみのみちびき" },
			cost: ["Water"],
			effect: { ja: "自分の山札から水ポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "アクアリング" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560386,
				tcgplayer: 606039,
			},
		},
	],
	rarity: "None",
	dexId: [490],
}

export default card
