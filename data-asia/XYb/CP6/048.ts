import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ドガース" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "うすい バルーン状の 体に 猛毒の ガスが つまっている。 ちかくに来ると 臭い。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "くさいガス" },
			damage: 10,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。ウラなら、こんらんにする。" },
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
				cardmarket: 562504,
				tcgplayer: 606115,
			},
		},
	],
	rarity: "Common",
	dexId: [109],
}

export default card
