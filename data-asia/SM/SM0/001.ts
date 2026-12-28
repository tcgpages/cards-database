import { Card } from "../../../interfaces"
import Set from "../SM0"

const card: Card = {
	set: Set,
	name: { ja: "モクロー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "警戒心が 強い。 昼は 光合成で 力を 溜めて 夜になったら 活動開始。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれづき" },
			damage: "10×",
			cost: ["Grass"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576606 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [722],
}

export default card
