import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "ガス状の 舌で なめられると 体の 震えが 止まらなくなり やがては 死 に いたるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },

	attacks: [
		{
			name: { ja: "あくむ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ホロウショット" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568537 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [93],
}

export default card
