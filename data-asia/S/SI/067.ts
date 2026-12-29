import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カエンジシ",
		'zh-tw': "火炎獅"
	},

	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "かえん",
			'zh-tw': "烈焰"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "はかいのツメ",
			'zh-tw': "破壞之爪"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個對手的戰鬥寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 70,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "摂氏 ６０００度の 息を 吐くが 獲物には 使わない。 肉は 生のほうが 好み だから。" },
	evolveFrom: { ja: "シシコ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587777,
				tcgplayer: 595598,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [668]
}

export default card