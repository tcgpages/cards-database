import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "スコルピ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "しっぽのはさみが とじると どうじに はりのさきから どくが にじみだす。 １ねん なにもたべずに たえられる。" },
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 10,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
		{
			name: { ja: "テールスマッシュ" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678436,
				tcgplayer: 608988,
			},
		},
	],
	rarity: "None",
	dexId: [451],
}

export default card
