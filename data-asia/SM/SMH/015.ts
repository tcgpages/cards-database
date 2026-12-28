import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "東洋の 古い 言い伝え にも 登場する。 威厳に あふれ たくましくも 美しい ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "ほのおのあらし" },
			damage: 190,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを、3個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564893,
				tcgplayer: 599230,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [59],
}

export default card
