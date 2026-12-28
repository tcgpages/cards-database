import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "暗い 洞窟に 住処を 作り 鋭い ツメを 使って 宝石を 掘り出しては 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みわくのひとみ" },
			cost: ["Darkness"],
			effect: { ja: "相手のトラッシュにあるサポートを1枚選び、このワザの効果として使う。" },
		},
		{
			name: { ja: "ひっそりのせる" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンにダメカンを3個のせる。" },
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
				cardmarket: 563556,
				tcgplayer: 603971,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563556 },
		},
	],
	rarity: "Common",
	dexId: [302],
}

export default card
