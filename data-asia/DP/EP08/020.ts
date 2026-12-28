import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "どくぶくろを おおきく ふくらませて ゴボゴボと ぶきみな おとを だす。あいてを いかくするためだ。" },
	stage: "Basic",
	level: "13",

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "どくばり" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690701,
				tcgplayer: 609345,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690701,
				tcgplayer: 609345,
			},
		},
	],
	rarity: "None",
	dexId: [453],
}

export default card
