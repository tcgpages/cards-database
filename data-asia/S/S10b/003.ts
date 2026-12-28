import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "フシギバナ",
		'zh-tw': "妙蛙花"
	},

	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 180,
	types: ["Grass"],

	description: {
		ja: "太陽エネルギーを 栄養にして 大きな花が 開く。 日なたに 引き寄せられるように 移動する。",
		'zh-tw': "把太陽的能源當成養分，開出碩大的花朵。總是朝著有陽光的地方移動。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "クラクラキャッチャー",
			'zh-tw': "暈暈捕捉器"
		},

		effect: {
			ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをどくとねむりにする。",
			'zh-tw': "在自己的回合時，可使用1次。擲1次硬幣若為正面，則選擇對手的1隻備戰寶可夢，與戰鬥寶可夢互換。然後，將新上場的寶可夢【中毒】與【睡眠】。"
		}
	}],

	attacks: [{
		name: {
			ja: "ソーラービーム",
			'zh-tw': "日光束"
		},

		damage: 130,
		cost: ["Grass", "Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "F",
	evolveFrom: { ja: "フシギソウ" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576745 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [3]
}

export default card