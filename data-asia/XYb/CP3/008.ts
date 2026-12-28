import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ユキワラシ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "おいしそうな 雪だるま！ こっそり かじっちゃおう。 大丈夫 だあれも 見てないよ？" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スノーアイス" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563123,
				tcgplayer: 605476,
			},
		},
	],
	rarity: "Common",
	dexId: [361],
}

export default card
