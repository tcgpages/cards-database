import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "バイウールー" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "立派に 伸びた ツノは 異性に アピールするために 生えている。 武器として 使うことはない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウールー" },

	attacks: [
		{
			name: { ja: "コットンガード" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482114,
				tcgplayer: 594991,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [832],
}

export default card
