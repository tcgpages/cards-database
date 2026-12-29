import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ミカルゲ" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "１０８個の 魂が 集まって 生まれた ポケモン。 要石の ひび割れに つながれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビーキャン" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、手札からポケモンを出して進化できない。" },
		},
		{
			name: { ja: "あやしいひかり" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564012,
				tcgplayer: 603625,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564012 },
		},
	],
	rarity: "Uncommon",
	dexId: [442],
}

export default card
