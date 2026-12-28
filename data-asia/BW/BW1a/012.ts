import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "バオッキー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "甘いものが 大好物。 体内の 炎を 燃やす エネルギーに なるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バオップ" },

	attacks: [
		{
			name: { ja: "はじけるほのお" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570002,
				tcgplayer: 600832,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570002,
				tcgplayer: 600832,
			},
		},
	],
	rarity: "Common",
	dexId: [514],
}

export default card
