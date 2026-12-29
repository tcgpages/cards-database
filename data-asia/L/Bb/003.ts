import { Card } from "../../../interfaces"
import Set from "../Bb"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "さむいところは にがて。 あつい ほのおを ふきだし すみやすいように まわりの かんきょうを かえるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひだね" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "マグマパンチ" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669887,
				tcgplayer: 609437,
			},
		},
	],
	rarity: "None",
	dexId: [126],
}

export default card
