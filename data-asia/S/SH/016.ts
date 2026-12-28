import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "暴噬龜"
	},

	illustrator: "kodama",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: {
		'zh-tw': "頸部可以伸縮。能從遠處迅速伸長頸部，用銳利的牙齒解決對手。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "堅硬啃咬"
		},

		effect: {
			'zh-tw': "擲1次硬幣若為正面，則增加50點傷害。"
		},

		damage: "80+",
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "カジリガメ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "首が 伸び縮みする。 離れた ところから 首を 一気に 伸ばし 鋭い キバで 敵を しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カムカメ" },

	attacks: [
		{
			name: { ja: "ハードバイト" },
			damage: "80+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、50ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564200,
				tcgplayer: 596195,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [834],
}

export const localized = { ja }
export default card