import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 50,
			cost: ["Psychic", "Colorless"],
		},
		{
			name: { ja: "トランスブレイク" },
			damage: 160,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576709 },
		},
	],
	regulationMark: "F",
	rarity: "Ultra Rare",
	dexId: [150],
}

export default card
