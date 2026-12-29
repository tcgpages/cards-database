import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "バタフリーVMAX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 300,
	types: ["Grass"],
	stage: "VMAX",
	evolveFrom: { ja: "バタフリーV" },

	attacks: [
		{
			name: { ja: "キョダイドクカゼ" },
			damage: 150,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570275 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [12],
}

export default card
