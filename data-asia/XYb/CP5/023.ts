import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "人々を 深い 眠りに 誘い 夢を 見せる 能力を 持つ。 新月の 夜に 活動する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダークカッター" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
		{
			name: { ja: "アビススリープ" },
			damage: 80,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。ポケモンチェックのとき、このねむりで投げるコインは2回になり、すべてオモテが出ないと回復しない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560398,
				tcgplayer: 606028,
			},
		},
	],
	rarity: "None",
	dexId: [491],
}

export default card
