import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "バタフリーV" },
	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 190,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "フラフラどく" },
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
		{
			name: { ja: "ブラストウインド" },
			damage: 130,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570274 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [12],
}

export default card
