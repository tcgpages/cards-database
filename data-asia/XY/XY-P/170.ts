import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "ガスから 生まれた 生命体。 毒を含んだ ガスの 体に 包まれると だれでも 気絶する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむけどく" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくとねむりにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602074,
				cardmarket: 553555,
			},
		},
	],
	rarity: "Promo",
	dexId: [92],
}

export default card
