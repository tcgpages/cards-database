import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトV" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "マジカルショット" },
			damage: 30,
			cost: ["Psychic"],
		},
		{
			name: { ja: "みなぎるはどう" },
			damage: "120+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "この番、このポケモンのHPを回復していたなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570303 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [282],
}

export default card
