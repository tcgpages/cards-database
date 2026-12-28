import { Card } from "../../../interfaces"
import Set from "../SP2"

const card: Card = {
	set: Set,
	name: { ja: "ウッウVMAX" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 320,
	types: ["Colorless"],
	stage: "VMAX",
	evolveFrom: { ja: "ウッウV" },

	attacks: [
		{
			name: { ja: "ダイフンシャ" },
			damage: "80×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数ぶんコインを投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 524810 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [845],
}

export default card
