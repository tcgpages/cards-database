import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ミルタンク" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ミルタンクの ミルクを のんで そだった こどもは けんこうで たくましい おとなに なるという。" },
	stage: "Basic",
	level: 32,

	attacks: [
		{
			name: { ja: "いやしのミルク" },
			cost: [],
			effect: { ja: "コインを2回投げ、オモテの数×3個ぶんのダメージカウンターを、自分のポケモン1匹からとる。" },
		},
		{
			name: { ja: "れんぞくころがり" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698881,
				tcgplayer: 605939,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698881,
				tcgplayer: 605939,
			},
		},
	],
	rarity: "Common",
	dexId: [241],
}

export default card
