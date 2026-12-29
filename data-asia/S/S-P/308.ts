import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒスイ バクフーンV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "こがす" },
			cost: [],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "せんりつのほのお" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、そのカードのオモテを見てから、相手の山札にもどして切る。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 597481,
				cardmarket: 738954,
			},
		},
	],
	regulationMark: "F",
	rarity: "Promo",
	dexId: [157],
}

export default card
