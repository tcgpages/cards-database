import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "デスカーン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "立派な かんおけの ふりをして 墓ドロボウを こらしめる。 純金で おおわれた 体。" },
	stage: "Stage1",
	evolveFrom: { ja: "デスマス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "くちないからだ" },
			effect: { ja: "このポケモンが、ワザのダメージを受けてきぜつするとき、コインを1回投げる。オモテなら、このポケモンはきぜつせず、残りHPが「10」の状態で場に残る。" },
		},
	],

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "40+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604666 },
		},
		{ type: "holo" },
	],
	rarity: "None",
	dexId: [563],
}

export default card
