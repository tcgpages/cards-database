import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "クズモー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "腐った 海藻に 擬態する。 気づかずに 近寄ってきた 獲物に 毒液を 浴びせて しとめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくえき" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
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
				cardmarket: 564342,
				tcgplayer: 603403,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564342 },
		},
	],
	rarity: "Common",
	dexId: [690],
}

export default card
