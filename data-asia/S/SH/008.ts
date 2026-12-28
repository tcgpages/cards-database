import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "九尾"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: {
		'zh-tw': "聰明伶俐但很會記仇。據說如果敢亂抓牠的尾巴，牠就會纏著你作祟１０００年。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "靈異火焰"
		},

		damage: 70,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "キュウコン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "頭が良くて 執念深い。 ふざけて しっぽを つかむと １０００年 たたられるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	attacks: [
		{
			name: { ja: "あやかしのほのお" },
			damage: 70,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564192,
				tcgplayer: 596187,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [38],
}

export const localized = { ja }
export default card