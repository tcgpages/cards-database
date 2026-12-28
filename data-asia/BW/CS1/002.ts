import { Card } from "../../../interfaces"
import Set from "../CS1"

const card: Card = {
	set: Set,
	name: { ja: "ムンナ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "人や ポケモンが 見た 夢を 食べる。 楽しい 夢を 食べると ピンク色の けむりを 吐き出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604650,
				cardmarket: 569845,
			},
		},
	],
	rarity: "None",
	dexId: [517],
}

export default card
