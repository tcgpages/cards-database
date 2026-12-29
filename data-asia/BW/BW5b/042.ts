import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ヤルキモノ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "心臓が １０倍の テンポで 鼓動 しているため ひとときも じっとしていられない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナマケロ" },

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569116,
				tcgplayer: 601514,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569116,
				tcgplayer: 601514,
			},
		},
	],
	rarity: "Common",
	dexId: [288],
}

export default card
