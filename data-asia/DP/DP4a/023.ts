import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ひとびとが あらそいを はじめると みずうみの おくそこから あらわれて すさんだ こころを いやすという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },
	level: 47,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふしぎなウロコ" },
			effect: { ja: "このポケモンは、相手の「ポケモンLV.X」からのワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "たつまき" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数ぶんのエネルギーを、相手からトラッシュ。すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698683,
				tcgplayer: 606776,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698683,
				tcgplayer: 606776,
			},
		},
	],
	rarity: "Rare",
	dexId: [350],
}

export default card
