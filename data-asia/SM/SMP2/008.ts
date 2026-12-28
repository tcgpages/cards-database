import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "大昔に とある 武将と ともに 戦い 国を 治めた という 伝説が 残されている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "セキュリティガード" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモン全員が、相手のポケモンから受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 90,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596447 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [59],
}

export default card
