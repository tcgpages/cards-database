import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "ふるい おはかから ドーミラーに そっくりな どうぐが ほりだされたが かんけいは わかっていない。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "にぶいひかり" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699104,
				tcgplayer: 605773,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699104,
				tcgplayer: 605773,
			},
		},
	],
	rarity: "Common",
	dexId: [436],
}

export default card
