import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "毒袋を ふくらませて 鳴らし 辺りに 不気味な 音を 響かせ 相手が ひるむと どくづきをする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくづき" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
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
				cardmarket: 568474,
				tcgplayer: 601611,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568474,
				tcgplayer: 601611,
			},
		},
	],
	rarity: "Common",
	dexId: [453],
}

export default card
