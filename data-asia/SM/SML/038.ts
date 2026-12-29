import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "食うか 寝るかしか していないが なにかの きっかけで 本気を出すと 凄い パワーを 発揮するらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すごいいびき" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564732 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [143],
}

export default card
