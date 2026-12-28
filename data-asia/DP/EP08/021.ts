import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "どくぶくろで つくられた もうどくは うでの くだを とおって こぶしの トゲに おくられるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "グレッグル" },
	level: "32",

	attacks: [
		{
			name: { ja: "しびれどく" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "相手をどくにする。コインを1回投げオモテなら、さらに相手をマヒにする。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690702,
				tcgplayer: 609372,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690702,
				tcgplayer: 609372,
			},
		},
	],
	rarity: "None",
	dexId: [454],
}

export default card
