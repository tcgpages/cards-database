import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "ナゾの 電波を 発信しており 半径１キロの 範囲では 気温が ２度 上がる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },

	attacks: [
		{
			name: { ja: "バチバチ" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "エレキボール" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563407,
				tcgplayer: 604089,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563407 },
		},
	],
	rarity: "Common",
	dexId: [82],
}

export default card
