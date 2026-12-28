import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "サーナイト",
		'zh-tw': "沙奈朵"
	},

	illustrator: "kodama",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],
	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "アルカナシャイン",
			'zh-tw': "奧祕閃耀"
		},

		effect: {
			ja: "自分の番に1回使える。自分の山札を上から2枚見て、その中から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは手札に加える。",
			'zh-tw': "在自己的回合時，可使用1次。查看自己的牌庫上方2張卡，選擇其中任意數量的基本能量卡，以任意方式附於自己的寶可夢身上。將剩餘卡加入手牌。"
		}
	}],

	attacks: [{
		name: {
			ja: "ブレインウェーブ",
			'zh-tw': "腦力波"
		},

		effect: {
			ja: "このポケモンについている超エネルギーの数×30ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的【超】能量的數量×30點傷害。"
		},

		damage: "60+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "トレーナーを 守るためなら サイコパワーを 使いきり 小さな ブラックホールを つくりだす。" },
	evolveFrom: { ja: "キルリア" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587887,
				tcgplayer: 595736,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [282]
}

export default card