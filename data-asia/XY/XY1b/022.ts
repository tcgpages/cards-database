import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "少しの 刺激に 反応して 爆発する。 バクダンボールと いうあだ名で 怖がられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	attacks: [
		{
			name: { ja: "かいでんぱ" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手の場のポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564449,
				tcgplayer: 603162,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564449,
				tcgplayer: 603162,
			},
		},
	],
	rarity: "Common",
	dexId: [101],
}

export default card
