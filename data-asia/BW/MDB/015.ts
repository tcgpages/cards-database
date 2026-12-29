import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "赤いツノで 人や ポケモンの 温かな 気持ちを キャッチすると 全身が ほのかに 熱くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 10,
			cost: ["Psychic"],
		},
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
				tcgplayer: 604813,
				cardmarket: 568211,
			},
		},
	],
	rarity: "None",
	dexId: [280],
}

export default card
