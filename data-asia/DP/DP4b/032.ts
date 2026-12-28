import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "アーボック" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "おなかの もようで てきを いかく。 もように おびえて うごけなくなった すきに からだで しめつける。" },
	stage: "Stage1",
	evolveFrom: { ja: "アーボ" },
	level: 31,

	attacks: [
		{
			name: { ja: "もうどく" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "相手がどくなら、40ダメージを追加。どくでないなら、相手をどくにする。" },
		},
		{
			name: { ja: "まきつく" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698622 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698622,
				tcgplayer: 606817,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [24],
}

export default card
