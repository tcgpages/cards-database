import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ポケモンや トレーナーを じっと 観察する。 ゴチムにしか 見えない なにかを 見つめているらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605016,
				cardmarket: 569819,
			},
		},
	],
	rarity: "None",
	dexId: [574],
}

export default card
