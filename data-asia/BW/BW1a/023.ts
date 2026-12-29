import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ムシャーナ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "おでこから 出ている 煙の 中には 人や ポケモンの 見た 夢が たくさん 詰まっているのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムンナ" },

	attacks: [
		{
			name: { ja: "さいみんこうせん" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ゆめくい" },
			damage: 90,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンがねむりでないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570013,
				tcgplayer: 600816,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570013,
				tcgplayer: 600816,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [518],
}

export default card
