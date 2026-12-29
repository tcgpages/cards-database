import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ドードー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "突然変異で 見つかった ふたつの 頭を 持つ ポケモン。 時速 １００キロで 走る。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "みだれづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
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
				cardmarket: 562523,
				tcgplayer: 606095,
			},
		},
	],
	rarity: "Common",
	dexId: [84],
}

export default card
