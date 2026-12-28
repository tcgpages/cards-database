import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "エリキテル" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "砂漠で 生活する。 太陽の 光を 浴びて 発電すれば エサを 食べなくても 平気なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽビンタ" },
			damage: "10+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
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
				cardmarket: 563986,
				tcgplayer: 603584,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563986 },
		},
	],
	rarity: "Common",
	dexId: [694],
}

export default card
