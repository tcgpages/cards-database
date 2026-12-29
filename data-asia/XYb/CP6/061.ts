import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "愛くるしい 姿から ペット用に 人気が ある。 ただし なかなか 見つけられない。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "うたう" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ゆびをふる" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選び、このワザとして使う。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562517,
				tcgplayer: 606091,
			},
		},
	],
	rarity: "Rare",
	dexId: [35],
}

export default card
