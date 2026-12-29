import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ヤドキングV",
		'zh-tw': "伽勒爾 呆呆王V"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 220,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ちょうごう",
			'zh-tw': "調合"
		},

		effect: {
			ja: "自分の手札を1枚トラッシュする。その後、自分の山札を3枚引く。",
			'zh-tw': "將自己的1張手牌丟棄。然後，從自己的牌庫抽出3張卡。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "はめつのひとこと",
			'zh-tw': "破滅一言"
		},

		effect: {
			ja: "次の相手の番の終わりに、このワザを受けたポケモンはきぜつする。",
			'zh-tw': "在下個對手的回合結束時，將受到這個招式的寶可夢【氣絕】。"
		},

		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587968,
				tcgplayer: 595827,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [199]
}

export default card