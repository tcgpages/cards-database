import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ポカブ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "鼻の 穴から 炎を 吹く。 カゼを ひくと 炎ではなく 真っ黒な 煙に なってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568893 },
		},
	],
	rarity: "None",
	dexId: [498],
}

export default card
