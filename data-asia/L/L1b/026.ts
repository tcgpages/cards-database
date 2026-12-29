import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ウパー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "ちじょうを あるきまわるときは ぬるぬるした どくの ねんまくで からだのひょうめんを おおっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽをふる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手のバトルポケモンは、ワザを使えない。" },
		},
		{
			name: { ja: "みずまき" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670019,
				tcgplayer: 608261,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670019 },
		},
	],
	rarity: "Common",
	dexId: [194],
}

export default card
