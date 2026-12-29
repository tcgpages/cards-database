import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "メガデンリュウEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Lightning"],
	stage: "MEGA",
	evolveFrom: { ja: "デンリュウEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "エクサボルト" },
			damage: "120+",
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、50ダメージを追加し、相手のバトルポケモンをマヒにしてよい。その場合、このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563540,
				tcgplayer: 603899,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563540 },
		},
	],
	rarity: "Double rare",
	dexId: [181],
}

export default card
