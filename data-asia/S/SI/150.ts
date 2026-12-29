import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カプ・コケコVMAX",
		'zh-tw': "卡璞・鳴鳴VMAX"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 320,
	types: ["Lightning"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "ダイショック",
			'zh-tw': "極巨衝擊"
		},

		effect: {
			ja: "自分のサイドの残り枚数が、相手のサイドの残り枚数より多いなら、相手のバトルポケモンをマヒにする。",
			'zh-tw': "若自己剩餘獎賞卡的張數，比對手剩餘獎賞卡的張數多，則將對手的戰鬥寶可夢【麻痺】。"
		},

		damage: 180,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "カプ・コケコV" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587860,
				tcgplayer: 595703,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [785]
}

export default card