import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "デパートの 寝具コーナーには プリンの 不思議な 子守唄を 収録した ＣＤが 売られている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うたごえ" },
			damage: 10,
			cost: ["Fairy"],
		},
		{
			name: { ja: "ころがる" },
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
			thirdParty: { cardmarket: 564725 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [39],
}

export default card
