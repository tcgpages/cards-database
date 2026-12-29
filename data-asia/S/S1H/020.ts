import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "モルペコVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 300,
	types: ["Lightning"],
	stage: "VMAX",
	evolveFrom: { ja: "モルペコV" },

	attacks: [
		{
			name: { ja: "ダイホウデン" },
			damage: 180,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568473 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [877],
}

export default card
