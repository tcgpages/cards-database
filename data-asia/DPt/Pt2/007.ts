import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイドGL" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "どくしばり" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手をどくにする。次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "ロングウィップ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンが特殊状態のとき、のぞむなら、このワザのダメージを、バトルポケモンではなくベンチポケモン1匹に与えてよい。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678087,
				tcgplayer: 607177,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678087,
				tcgplayer: 607177,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [407],
	suffix: "SP",
}

export default card
