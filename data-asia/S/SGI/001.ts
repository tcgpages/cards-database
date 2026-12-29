import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "寒さに 強く 氷の 海も 平気。 皮膚は スベスベで 少しだけ ひんやり しているよ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こごえるかぜ" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "スプラッシュアーチ" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべて手札にもどし、相手のベンチポケモン1匹に、100ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564258,
				tcgplayer: 593932,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [131],
}

export default card
