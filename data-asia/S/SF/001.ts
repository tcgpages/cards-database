import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "ユキハミ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "地面に 積もった 雪を 食べる。 たくさん 食べれば 食べるほど 背中の 棘は 立派に 育つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 533927 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [872],
}

export default card
