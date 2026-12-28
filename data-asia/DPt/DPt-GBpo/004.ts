import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "ヘイガニ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "どんな かんきょうにも てきおうする つよい せいめいりょくの もちぬし。 はさんだ えものは はなさない。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "クラブハンマー" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "するどいハサミ" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678432,
				tcgplayer: 608980,
			},
		},
	],
	rarity: "None",
	dexId: [341],
}

export default card
