import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "素早さで 相手を 翻弄する。 両手 両足を 使った 独特の 戦い方を する。" },
	stage: "Stage2",
	evolveFrom: { ja: "モウカザル" },

	attacks: [
		{
			name: { ja: "フレアドライブ" },
			damage: 120,
			cost: ["Fire", "Fire"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュする。" },
		},
		{
			name: { ja: "だいえんじょう" },
			damage: 200,
			cost: ["Fire", "Fire"],
			effect: {
				ja: "自分のトラッシュに炎エネルギーが10枚以上ないなら、このワザは失敗。自分のトラッシュから炎エネルギーを10枚選び、相手に見せてから、山札にもどす。そして山札を切る。",
			},
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562572,
				tcgplayer: 603288,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562572,
				tcgplayer: 603288,
			},
		},
	],
	rarity: "Rare",
	dexId: [392],
}

export default card
