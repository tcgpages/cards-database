import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "全身が 燃えていて 息を するだけでも 熱い。 くしゃみと 同時に 炎が 噴きだすぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおのパンチ" },
			damage: 50,
			cost: ["Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564704 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [126],
}

export default card
