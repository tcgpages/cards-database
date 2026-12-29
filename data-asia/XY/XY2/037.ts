import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ニャスパー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "強力な サイコパワーが 漏れ出さないように 放出する 器官を 耳で ふさいでいるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "ねこだまし" },
			damage: 10,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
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
				cardmarket: 564340,
				tcgplayer: 603346,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564340 },
		},
	],
	rarity: "Common",
	dexId: [677],
}

export default card
