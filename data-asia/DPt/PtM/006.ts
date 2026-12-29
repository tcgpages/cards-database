import { Card } from "../../../interfaces"
import Set from "../PtM"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ミュウツー" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "サイコバリア" },
			effect: { ja: "このポケモンは、相手の「進化していないポケモン」のワザによるダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギガバーン" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 676434 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [150],
}

export default card
