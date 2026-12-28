import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "尻尾の 炎は ヒトカゲの 生命力の 証。 元気だと さかんに 燃えさかる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ほのお" },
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
			thirdParty: {
				cardmarket: 564701,
				tcgplayer: 596490,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [4],
}

export default card
