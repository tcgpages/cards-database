import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },
	level: 24,

	attacks: [
		{
			name: { ja: "テレポートブレイク" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "ちょうねんりき" },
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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678631,
				tcgplayer: 607098,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678631,
				tcgplayer: 607098,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [281],
}

export default card
