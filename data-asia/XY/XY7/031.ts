import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ヤジロン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "一本足で 回転しながら 移動する。 古代の 遺跡から 見つかった 珍しい ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビンタ" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563543,
				tcgplayer: 603905,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563543,
				tcgplayer: 603905,
			},
		},
	],
	rarity: "Common",
	dexId: [343],
}

export default card
