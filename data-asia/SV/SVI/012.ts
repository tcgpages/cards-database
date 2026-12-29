import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "rika",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "人や ポケモンを 背中に 乗せて 海を 渡ることが 大好き。 人の 言葉を 理解できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "なみのり" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761032 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [131],
}

export default card
