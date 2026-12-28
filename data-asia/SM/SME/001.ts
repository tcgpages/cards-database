import { Card } from "../../../interfaces"
import Set from "../SME"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "ミュウの 遺伝子を 組み替えて 生み出された。 ポケモンで 一番 凶暴な 心を 持つという。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "プレッシャー" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンが使うワザのダメージは、すべて「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565072,
				tcgplayer: 599043,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [150],
}

export default card
