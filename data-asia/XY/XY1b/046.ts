import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ドードー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "突然変異で 見つかった ２つの 頭を 持つ ポケモン。 時速１００キロで 走る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルアタック" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564473,
				tcgplayer: 603158,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564473,
				tcgplayer: 603158,
			},
		},
	],
	rarity: "Common",
	dexId: [84],
}

export default card
