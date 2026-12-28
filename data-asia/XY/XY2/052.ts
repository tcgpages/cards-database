import { Card } from "../../../interfaces"
import Set from "../XY2"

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

	abilities: [
		{
			type: "Ability",
			name: { ja: "フラワーベール" },
			effect: { ja: "このポケモンがいるかぎり、自分の草ポケモン全員の最大HPは、それぞれ「20」大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 20,
			cost: ["Fairy"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564355,
				tcgplayer: 603351,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564355,
				tcgplayer: 603351,
			},
		},
	],
	rarity: "Common",
	dexId: [670],
}

export default card
