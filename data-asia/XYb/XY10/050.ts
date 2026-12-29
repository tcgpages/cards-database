import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "あらゆる ものが 出す 波動を 読みとることで １キロ先に いる 相手の 気持ちも 理解できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "しんくうは" },
			damage: 50,
			cost: ["Metal"],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
		{
			name: { ja: "ファイトアローン" },
			damage: "30+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "自分の場のポケモンの数が、相手の場のポケモンの数より少ないなら、その少ない数×60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562992,
				tcgplayer: 602934,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562992 },
		},
	],
	rarity: "Rare",
	dexId: [448],
}

export default card
