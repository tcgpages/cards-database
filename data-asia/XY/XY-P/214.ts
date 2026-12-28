import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "あらゆる ものが 出す 波動を 読みとることで １キロ先に いる 相手の 気持ちも 理解できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "ボーンラッシュ" },
			damage: "30×",
			cost: ["Fighting"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "マッハクロー" },
			damage: 90,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602118,
				cardmarket: 553783,
			},
		},
	],
	rarity: "Promo",
	dexId: [448],
}

export default card
