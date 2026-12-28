import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "めったに 姿を 現さないが ひとたび 暴れ出すと 大きな 都市が 壊滅するときもある。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },

	attacks: [
		{
			name: { ja: "あばれしぶき" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "アクアテール" },
			damage: "90+",
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数ぶんコインを投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563047,
				tcgplayer: 605218,
			},
		},
	],
	rarity: "None",
	dexId: [130],
}

export default card
