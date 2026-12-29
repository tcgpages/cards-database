import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "デスマス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "お墓に 埋葬された 人の 魂が ポケモンに 変化した。 死ぬ前の 記憶が 残っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おにび" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604986,
				cardmarket: 567977,
			},
		},
	],
	rarity: "None",
	dexId: [562],
}

export default card
