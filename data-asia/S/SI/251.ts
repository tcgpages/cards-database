import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "クロバット",
		'zh-tw': "叉字蝠"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],
	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ごっそりドロー",
			'zh-tw': "全數抽出"
		},

		effect: {
			ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札を3枚引く。",
			'zh-tw': "在自己的回合，當從手牌使出這張卡並完成進化時，可使用1次。從自己的牌庫抽出3張卡。"
		}
	}],

	attacks: [{
		name: {
			ja: "つばさでうつ",
			'zh-tw': "翅膀攻擊"
		},

		damage: 100,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E",
	description: { ja: "人や ポケモンの 生き血が エサ。 少し 吸わないで いるだけで 弱って 飛べなくなって しまう。" },
	evolveFrom: { ja: "ゴルバット" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587961,
				tcgplayer: 595819,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [169]
}

export default card