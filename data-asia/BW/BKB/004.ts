import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "左右にある ユニットから だす 電磁波で 重力を さえぎって 空に 浮かぶのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エレキボール" },
			damage: 10,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604956,
				cardmarket: 568016,
			},
		},
	],
	rarity: "None",
	dexId: [81],
}

export default card
