import { Card } from "../../../interfaces"
import Set from "../X30"

const card: Card = {
	set: Set,
	name: { ja: "フラエッテ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "花畑を 飛び回り 枯れかけた 花を 世話する。 花の 秘められた 力を 引き出して 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "フラベベ" },

	attacks: [
		{
			name: { ja: "はなふぶき" },
			cost: ["Fairy"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564416,
				tcgplayer: 606019,
			},
		},
	],
	rarity: "None",
	dexId: [670],
}

export default card
