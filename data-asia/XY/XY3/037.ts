import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "リボンのような 触角で サイコパワーを 増幅させる。 なにかを じっと 見つめている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビンタ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ねんりき" },
			damage: 10,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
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
				cardmarket: 564092,
				tcgplayer: 603470,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564092 },
		},
	],
	rarity: "Common",
	dexId: [574],
}

export default card
