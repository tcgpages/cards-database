import { Card } from "../../../interfaces"
import Set from "../X30"

const card: Card = {
	set: Set,
	name: { ja: "シュシュプ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Fairy"],

	description: { ja: "かいだ 者を うっとりさせる 香りを 体から 漂わせる。 食べた もので 香りが 変わる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 10,
			cost: ["Fairy"],
		},
		{
			name: { ja: "きまぐれこうげき" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564417,
				tcgplayer: 606020,
			},
		},
	],
	rarity: "None",
	dexId: [682],
}

export default card
