import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ハトーボー" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "世界の どこに いても 自分の 巣の 場所は わかるので トレーナーとも はぐれたりしない。" },
	stage: "Stage1",
	evolveFrom: { ja: "マメパト" },

	attacks: [
		{
			name: { ja: "エアスラッシュ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568745,
				tcgplayer: 601570,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568745,
				tcgplayer: 601570,
			},
		},
	],
	rarity: "Common",
	dexId: [520],
}

export default card
