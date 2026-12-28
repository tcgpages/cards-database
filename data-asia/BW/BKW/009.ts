import { Card } from "../../../interfaces"
import Set from "../BKW"

const card: Card = {
	set: Set,
	name: { ja: "エネコ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "自分の しっぽを 追いかけて 遊んでいると 目を 回すといった 可愛らしい 一面を みせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "トリプルビンタ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568001 },
		},
	],
	rarity: "None",
	dexId: [300],
}

export default card
