import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ネマシュ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "光る 胞子を あたりに ばらまく。 危険だが ネマシュの棲む 森への ナイトツアーは 人気が ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむりのほうし" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596443 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [755],
}

export default card
