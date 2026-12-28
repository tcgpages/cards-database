import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ポケモンや トレーナーを じっと 観察する。 ゴチムにしか 見えない なにかを 見つめているらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562866,
				tcgplayer: 605422,
			},
		},
	],
	rarity: "None",
	dexId: [574],
}

export default card
