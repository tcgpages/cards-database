import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "エネコ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "自分の しっぽを 追いかけて 遊んでいると 目を 回すといった 可愛らしい 一面を みせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "おうふくビンタ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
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
				cardmarket: 568494,
				tcgplayer: 601630,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568494,
				tcgplayer: 601630,
			},
		},
	],
	rarity: "Common",
	dexId: [300],
}

export default card
