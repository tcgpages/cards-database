import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "メガニウム" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "メガニウムが はきだす いきには かれた くさきを よみがえらせる ちからが ひめられている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ベイリーフ" },

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608548,
				cardmarket: 566066,
			},
		},
	],
	rarity: "Promo",
	dexId: [154],
}

export default card
