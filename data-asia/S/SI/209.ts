import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オコリザル",
		'zh-tw': "火爆猴"
	},

	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "こんじょうパンチ",
			'zh-tw': "毅力拳"
		},

		effect: {
			ja: "相手のバトルポケモンが「ポケモンV」なら、60ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為「寶可夢【V】」，則增加60點傷害。"
		},

		damage: "30+",
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "他の ポケモンよりも 脳内の 血管が 丈夫なので 怒り 続けても 元気で いられるのだ。" },
	evolveFrom: { ja: "マンキー" },
	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 587919,
				tcgplayer: 595774,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [57]
}

export default card