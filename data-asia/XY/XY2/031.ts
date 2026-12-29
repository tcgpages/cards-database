import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "エリキテル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "砂漠で 生活する。 太陽の 光を 浴びて 発電すれば エサを 食べなくても 平気なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "はかいビーム" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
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
				cardmarket: 564334,
				tcgplayer: 603361,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564334,
				tcgplayer: 603361,
			},
		},
	],
	rarity: "Common",
	dexId: [694],
}

export default card
